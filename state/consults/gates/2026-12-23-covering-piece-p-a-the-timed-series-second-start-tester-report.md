COVERING P-A TIMED SERIES AT 73de59225: run; stops met first batch S near quarter beside, first batch S 1/64 a beside, first batch S 1/64 c beside (the test panicked at the end of the table, rc=101); cells 16; trials 20; late cancels P 0, BA 0; P3 held; P4 held; the lease cell over the drain by more than a tenth P, BA; files unchanged yes; results committed c3f9fe924; tree held yes; floors held yes

Model: Sonnet 5.5 (claude-sonnet-5-5, from my system note; not confirmed from a file). No override, no handoff. Local token usage: not at hand.

Four failure classes for this harness:
- Interface: the test calls the engine's own entries (`stream_unplaced_rows_with_cancel`, `stream_with_cancel`) on the trial's three real files in a release build.
- Result claims: every claim points to the table in kernel/RESULTS.md, my t-07 figures and t-04 log.
- Operator-facing lines: the new RESULTS.md section says what was measured at c3f9fe924's parent, 73de59225.
- Assertion: the test reaches its end assertion, and that assertion is what failed on the stops.

Test re-read at 73de59225 (whole): it has every cell of section 6's table, one uncounted run of each cell, 20 trials, p50 and p95, and each stop printed from its comparison.
- Tile cell: trial 0 is uncounted. Both the alone and the beside rows are printed.
- Cancel cell: its uncounted run is added. Trials that ended before the request are made again, trials that ended late are counted, and both numbers and the longest late figure are printed.
- Lease cell: its uncounted run is added.
- Lease span, in my words: the test measures the entry called, to the lease given back, by asking `active_leases()` again in a loop with no fixed interval, yielding its turn between two questions. The form's span is "lease acquired, to producer finished".

Checks. Before: HEAD 73de59225952b664aeeb2f2da296bac100562ce5 and a clean porcelain. clang-cl was on PATH. Both floors held. The sha256 of S, P and BA equalled the trial's report, and the three hashes were the same after the run (t-10).

Commands (PREFIX env, `--release --locked -p spatial-engine --features fixture --test unplaced_rows_timing`):
- Build with --no-run: `timeout 7200 cargo test ... --no-run`, rc=0. Log t-02-build.log, 207 bytes, sha256 6442d2497a5d5bd11badb6eb144fc722c5a85123dc68e2cf445b7a5cbcad0349. The build ended before 16:07:09Z, which was my `date -u` after it.
- Series: `UNPLACED_TIMING_FILES=D:/wt-data/covtrial-1221/files-2 UNPLACED_TIMING_EXTENT=2600003.2,1200003.2,2612676.8,1212636.8 UNPLACED_TIMING_TRIALS=20 timeout 7200 cargo test ... -- --ignored --test-threads=1 --nocapture`, rc=101. Start 16:08:22Z, end 16:09:22Z, the test 59.26 s. Log t-04-series.log, 3493 bytes, sha256 773ce11810b90af44aa0f78b9bb69b5ce6c13c9c70587d6301cc02b226f4e03b. The rc=101 is the test's own stop panic, not a broken run: the table printed whole.

Table, from t-07-figures.txt (my script, sha256 15e779cde54f0de8f5b156d02dfea632ce1dbc74f98b1d14a2c76a58765c7038), in ms:

| Cell | p50 | p95 | Stop met |
|---|---|---|---|
| drain S | 17.527 | 19.069 | no (limit 61.8) |
| drain P | 164.524 | 187.231 | no (501.3) |
| drain BA | 460.732 | 524.139 | no (1563.8) |
| first batch near quarter, alone | 92.032 | 104.645 | no stop |
| first batch near quarter, beside | 147.858 | 170.313 | **YES** |
| first batch 1/64 a, alone | 64.524 | 84.030 | no stop |
| first batch 1/64 a, beside | 124.464 | 134.526 | **YES** |
| first batch 1/64 b, alone | 68.658 | 79.196 | no stop |
| first batch 1/64 b, beside | 118.417 | 128.744 | no |
| first batch 1/64 c, alone | 67.723 | 85.373 | no stop |
| first batch 1/64 c, beside | 125.223 | 138.113 | **YES** |
| cancel P | 6.166 | 7.700 | no (100) |
| cancel BA | 14.699 | 23.097 | no (100) |
| lease cell S | 15.243 | 17.688 | none |
| lease cell P | 165.410 | 211.115 | none |
| lease cell BA | 491.960 | 600.977 | none |

Stop lines, each printed from its comparison:
- Near quarter: p95 beside 170.313 exceeds p95 alone 104.645 by over a tenth and over 50 ms: stop met.
- 1/64 a: p95 beside 134.526 against alone 84.030: stop met.
- 1/64 c: p95 beside 138.113 against alone 85.373: stop met.
- 1/64 b: p95 beside 128.744 against alone 79.196: not met. The beside p95 is 49.548 ms above alone, so the over-50-ms half of the rule failed by about 0.45 ms. That is my arithmetic, not a test line.
- All other stops: not met.

Following the form, the stops are not tuned away and the figures go to the advisor.

Cancel trials: P 0 ended before the request and 0 ended late (longest 0.000 ms); BA the same. So no p50 or p95 contains a lower bound. Trials counted: 20 in every cell. Rows: the test prints only BA's count, so S and P row counts are not in the output.

P3 and P4: P3 held. S drain p50 17.527 ms and p95 19.069 ms, against the trial's B p95 of 30.890 ms, and the drain stop was not met. P4 held: "R1 | BA ends with count 0 and limit reached false".

Lease cell against the drain's p95 of the same file, by my script:
- S: 17.688 against 19.069, not longer by more than one tenth.
- P: 211.115 against 187.231, longer by more than one tenth.
- BA: 600.977 against 524.139, longer by more than one tenth.
- No stop. The figures carry the measured span's words, the form's span beside them, the containment, the upper bound, and the loop, in RESULTS.md. The cell beside the tile runs on a second handle of S, so the engine's limit of leases is not exercised, and RESULTS.md says so.

One log oddity. During cancel on BA the engine's stream thread printed: "thread 'engine-geoparquet-stream' (69660) panicked at ...duckdb-1.10505.0\src\arrow_batch.rs:46:25: Failed to fetch Arrow record batch: INTERRUPT Error: Interrupted!". The test still counted the cancel as seen (late cancels 0). It is noted in RESULTS.md. This may be worth a look by the advisor.

Hold lines, from m-01 (build) and m-02 (series):
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:36932 also=bash.exe:42056 (commands started from now on inherit it; release when done)
/c above floor
/d above floor
/c above floor
/d above floor
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:36932 affinity=FFFF (cores 0-15)
```
- m-02 holds the lines above; the build's hold, m-01, has the same shape (shell 73696).
- The series' hold was `covering P-A: timed series, machine alone`.
- Floor inside the hold: before and after, both above.

Machine statuses:
- Before the series' hold, t-03: `holds none`, `bookings none`, `reading quiet=False average=22.1% ... others=none ...`. No other hold running.
- After, t-05: `holds none`, then `queued project=SpatialIDE mode=shared kind=hold pid=20064 started=2026-12-23T16:09:13.588Z what="several features cost: main builds" minutes=60`. This is another run of this project, queued after the series began; it was queued at 16:09:13Z, 9 s before the series ended and 51 s into it, but it was not running (holds none) and could only have queued. I took no action on it.
- The after status reads `others=SpatialIDE:shared`, and it was taken after my release.
- Other-project masking: no other-project name appeared.

New RESULTS.md section (39 lines, appended at the end of kernel/RESULTS.md, nothing else changed): "Piece P-A, R1: the timed series of the unplaced rows (the tester, 2026-12-23)". Whole text at D:/wt-data/pa-build-1222/t/t-08-section.md. It has:
- commit, release build, run time;
- what was timed, in the form's words;
- the files with bytes and sha256;
- the three stops met;
- the whole table;
- cancel trials;
- P3 and P4;
- the lease departure paragraph;
- the beside-tile limit note;
- the not-shown list (docs/08 scales, cold cache, file in no spatial order, another machine) and no docs/08 claim.

Commit: c3f9fe924dc5bec951961253fa5a10e15cc6eab2, subject `docs: kernel: the timed series of the unplaced rows`, one file. Published in its own call; ls-remote printed `c3f9fe924dc5bec951961253fa5a10e15cc6eab2	refs/heads/cut/covering-unplaced-rows`. After: HEAD is that commit and the porcelain is empty.

Files I wrote, all in D:/wt-data/pa-build-1222/t:
- t-01-before.sh and t-01-before.txt
- t-02-build.log
- t-03-status-before.txt
- t-04-series.log
- t-05-status-after.txt
- t-06-figures.py, t-07-figures.txt
- t-08-section.md
- t-09-msg.txt
- t-10-after.txt
- m-01-hold.txt, m-02-hold.txt

Departures from the brief:
- The first start (head fd813345d) stopped at the read, because the cancel and lease cells had no uncounted run. This is the second start, at 73de59225.
- The brief's files t-01-before.txt came from a script t-01-before.sh, not a bare command.
- The "after" machine status is taken in the same backgrounded call, after the release; no other call was made while the series ran.
- `git commit -s` made git add a Signed-off-by line; I typed none.
- RESULTS.md has no row counts for S and P because the test does not print them.
- I fixed two phrases in the section before committing (the P3 wording and the thread's name).

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-a-the-timed-series-second-start-tester-report.md

No call was refused.

---

The custodian's note, not the tester's words: filed whole, as it arrived (9098 bytes, sha256 0a2422157f92bf0675be4fc6a7cfb037eff6d3570b021a42639cd6b22dda4ad1). The custodian checked after it: the remote branch equals the head, the tree is clean, one file changed, and the figures of the report equal the log of the run. In the cells beside the tile the test runs the statement again and again until the tile's first batch has come (`first_batch` beside a thread that calls `drain_statement` in a loop, since 291101fb3); the form says "alone and beside the statement", and the trial's probe ran it once. The report and the section of kernel/RESULTS.md do not say so. The stop and this cause went to the advisor on 2026-12-23. The panic line in the log is the duckdb crate's own at an interrupt; the engine catches it, on the base too.
