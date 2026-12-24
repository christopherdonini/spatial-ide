P-A ONE STATEMENT: PUBLISHED 9fc4291d02b1152a596cacc8682b6d537df11736; tests 3496 of 3500; stand-in run of both tests reached the end; clippy exit 0; fmt exit 0; figures of the record unchanged yes

**Before.** D:/wt/pa-build-1222 was at f07f76cd75e350ceb85d485ce3351703f4393f4c, porcelain empty, both floors above. I read Amendment 2 whole, rulings 26, 27 and 28, and the narrow read, whole. Folder numbering went on after w-143: I used w-144 to w-154, r-122, m-26, c-12 and c-13, and overwrote nothing. Ruling 28's cell (d), the lease after a cancel, was ordered while I was writing the test, so it is in the same commit and I made no separate commit for it.

**Commits** (all published together, with f07f76cd7, which is not mine):
| commit | subject | numstat |
|---|---|---|
| f07f76cd7 | Amendment 2 (not mine) | |
| 8de979f6ebf12648ad8ef6e57b2b3fd47b3be048 | `test: engine: a tile beside one statement, and the lease after the stream's end (ADV-2026-12-23-26)` | 278 added, 82 removed, `engine/tests/unplaced_rows_timing.rs` only |
| 9fc4291d02b1152a596cacc8682b6d537df11736 | `docs: kernel: what the beside cells of the unplaced-rows series measured` | 8 added, 6 removed, `kernel/RESULTS.md` only |

I used `commit -s`, with no sign-off line typed.

**The old cells keep their code.** Their only change is the row names: "first batch, S, <area>, beside the statement started again and again". Three changes sit around them. `drain_statement` now calls `drain_with_end`. The area list is the function `areas`, whose values equal the old inline ones. The old `first_batch` became `first_batch_at(.., || {}).0`. One clause was added to the cancel cell: `cancel_latency` takes a `lease` flag that is `false` there.

**The new test's text.** Test function (the helpers follow):
```rust
#[test]
#[ignore = "the one-statement cells: a tester runs it by name in a release build inside one shared hold"]
fn the_unplaced_rows_beside_one_statement_timed_series() {
    let f = files();
    let ext = |var: &str| {
        if f.stand_in {
            f.extent
        } else {
            extent_env(var).expect(var)
        }
    };
    let (ep, ebf) = (
        ext("UNPLACED_TIMING_EXTENT_P"),
        ext("UNPLACED_TIMING_EXTENT_BF"),
    );
    println!(
        "R1 | one statement | stand-in: {} | trials: {} | extents S {:?} P {ep:?} BF {ebf:?}",
        f.stand_in, f.trials, f.extent
    );
    let open = |path: &PathBuf| Dataset::open(path).expect("a file of the series");
    let (s, p, ba) = (open(&f.s), open(&f.p), open(&f.ba));
    let mut table = Table { stops: vec![] };

    // (a) S: a tile alone, and beside one statement started at the same moment. A stop.
    let s2 = open(&f.s);
    for (name, area) in areas(f.extent) {
        let cell = format!("(a) first batch, S, {name}");
        beside_cell(&mut table, &cell, &s, &s2, area, f.trials, true);
    }
    // (b) P and BF: the near quarter of each file's own extent. A mark.
    for (name, path, ext) in [("P", &f.p, ep), ("BF", &f.bf, ebf)] {
        let (tile, stmt) = (open(path), open(path));
        let cell = format!("(b) first batch, {name}, near quarter");
        beside_cell(&mut table, &cell, &tile, &stmt, areas(ext)[0].1, f.trials, false);
    }
    // (c) The lease: the entry called to the lease given back, and the end of the stream to it.
    let mut drain_p50 = std::collections::HashMap::new();
    for (name, ds) in [("S", &s), ("P", &p), ("BA", &ba)] {
        let trial = || {
            let (t, end) = drain_with_end(ds);
            quiet(&[ds]);
            let given = Instant::now();
            [ms(given - t), ms(given - end), ms(end - t)]
        };
        let mut v: Vec<[f64; 3]> = (0..=f.trials).map(|_| trial()).collect();
        v.remove(0); // the first run is the uncounted one
        let col = |k: usize| v.iter().map(|x| x[k]).collect::<Vec<f64>>();
        drain_p50.insert(name, pct(&col(2), 0.5));
        let cell = format!("(c) lease held, {name}");
        table.over(&format!("{cell}, entry called to lease given back"), &col(0), "no stop", None);
        let over = pct(&col(1), 0.5) > 20.0;
        let rule = format!("no stop; p50 above 20 ms (goes to the advisor): {over}");
        table.over(&format!("{cell}, end of stream to lease given back"), &col(1), &rule, None);
    }
    // (d) The lease after a cancel on P and BA: the cancel observed to the lease given back, asked
    // with the stream still held; the cancel is requested at half of (c)'s p50 drain.
    for (name, ds) in [("P", &p), ("BA", &ba)] {
        let after = Duration::from_secs_f64(drain_p50[name] / 2000.0);
        let _ = cancel_latency(ds, after, true); // the uncounted run, whatever it gave
        let (mut v, mut before, mut late) = (vec![], 0, 0);
        while v.len() + late < f.trials {
            match cancel_latency(ds, after, true) {
                (Ok(_), given_back) => v.push(given_back),
                (Err(None), _) => before += 1,
                (Err(Some(_)), _) => late += 1,
            }
            assert!(before < 1000, "the stream always ended before the request");
        }
        println!("R1 | (d) {name}: requested at {:.3} ms (half of (c)'s p50 drain {:.3} ms) | {before} trial(s) ended before the request, made again | {late} ended after it with no cancel seen, no figure, not made again | {} figures", ms(after), drain_p50[name], v.len());
        if !v.is_empty() {
            let cell = format!("(d) lease after cancel, {name}, cancel observed to lease given back (upper bound by the asking loop, stream still held)");
            table.over(&cell, &v, "no stop", None);
        }
    }

    let stops = &table.stops;
    assert!(stops.is_empty(), "a stop is met in: {stops:?}; the figures go to the advisor");
}
```
(rustfmt wrapped some of the `table.over` and `beside_cell` calls into several lines; the content is the same).

New or changed helpers:
```rust
fn drain_with_end(ds: &Dataset) -> (Instant, Instant) {   // the instant before the entry, and the one next_into gave None
    let t = Instant::now();
    let mut s = ds.stream_unplaced_rows_with_cancel(None, None, None, CancelToken::new()).expect("the statement opens");
    let mut buf = Vec::new();
    while let Some(item) = s.next_into(&mut buf) { item.expect("a batch"); buf.clear(); }
    (t, Instant::now())
}
fn quiet(ds: &[&Dataset]) {   // wait until active_leases() is 0 on every handle; 60 s guard
    let t = Instant::now();
    while ds.iter().any(|d| d.connections().active_leases() != 0) {
        assert!(t.elapsed() < Duration::from_secs(60), "a lease stayed held");
        std::thread::yield_now();
    }
}
impl Table { fn over(&mut self, cell: &str, v: &[f64], rule: &str, met: Option<bool>) { self.row(cell, pct(v, 0.5), pct(v, 0.95), rule, met); } }
fn areas([x0, y0, x1, y1]: [f64; 4]) -> [(&'static str, [f64; 4]); 4] {   // near quarter at xmin,ymin and the three 1/64, as before
    let (w, h) = (x1 - x0, y1 - y0);
    let small = |fx: f64, fy: f64| [x0 + w * fx, y0 + h * fy, x0 + w * (fx + 0.125), y0 + h * (fy + 0.125)];
    [("near quarter", [x0, y0, x0 + w * 0.5, y0 + h * 0.5]), ("1/64 a", small(0.1, 0.1)), ("1/64 b", small(0.5, 0.3)), ("1/64 c", small(0.7, 0.8))]
}
fn first_batch_at(ds: &Dataset, area: [f64; 4], go: impl FnOnce()) -> (f64, Instant) {
    let q = ViewportQuery::viewport(Bbox { xmin: area[0], ymin: area[1], xmax: area[2], ymax: area[3] }, ds.crs().identifier().to_string());
    go();                       // the clock starts when `go` returns
    let t = Instant::now();
    let mut s = ds.stream_with_cancel(&q, CancelToken::new()).expect("the tile opens");
    let mut buf = Vec::new();
    match s.next_into(&mut buf) {
        Some(Ok(_)) => {}
        Some(Err(e)) => panic!("the tile over {area:?} gave an error, not a batch: {e}"),
        None => panic!("the tile over {area:?} ended without a batch"),
    }
    let e = t.elapsed();
    (ms(e), t + e)
}
fn beside(tile: &Dataset, stmt: &Dataset, area: [f64; 4]) -> (f64, f64, bool) {
    let (flag, ready) = (AtomicBool::new(false), Barrier::new(2));
    std::thread::scope(|sc| {
        let statement = sc.spawn(|| {
            ready.wait();
            flag.store(true, Ordering::SeqCst);
            drain_with_end(stmt)
        });
        let (tile_ms, at) = first_batch_at(tile, area, || {
            ready.wait();
            while !flag.load(Ordering::SeqCst) { std::hint::spin_loop(); }
        });
        let (t, end) = statement.join().unwrap();
        (tile_ms, ms(end - t), end < at)
    })
}
fn beside_cell(table: &mut Table, cell: &str, tile: &Dataset, stmt: &Dataset, area: [f64; 4], trials: usize, stop: bool) {
    let (mut alone, mut with, mut own, mut ended) = (vec![], vec![], vec![], 0);
    for trial in 0..=trials {                       // trial 0 is the uncounted one
        quiet(&[tile, stmt]);
        let a = first_batch_at(tile, area, || {}).0;
        quiet(&[tile, stmt]);
        let (b, o, e) = beside(tile, stmt, area);
        if trial > 0 { alone.push(a); with.push(b); own.push(o); ended += usize::from(e); }
    }
    let (pa, pb) = (pct(&alone, 0.95), pct(&with, 0.95));
    let (a50, b50) = (pct(&alone, 0.5), pct(&with, 0.5));
    table.row(&format!("{cell}, alone"), a50, pa, "no stop", None);
    let met = pb > pa * 1.1 && pb - pa > 50.0;
    let word = if stop { "stop" } else { "mark" };
    let name = format!("{cell}, beside one statement");
    println!("R1 | {name} | p50 {b50:.3} ms | p95 {pb:.3} ms | {word} when p95 beside over p95 alone {pa:.3} by over a tenth and over 50 ms | {word} met: {met}");
    if stop && met { table.stops.push(name); }
    println!("R1 | {cell} | the statement's own p50 {:.3} ms | it ended before the tile's first batch in {ended} of {trials} trials", pct(&own, 0.5));
}
// cancel_latency(ds, after, lease) -> (Result<f64, Option<f64>>, f64): the first test's cancel trial
// with two changes. The loop now gives (instant, cancelled?); the result is
//   match (cancelled, end < requested) { (true, _) => Ok(l), (_, true) => Err(None), _ => Err(Some(l)) }
// and with `lease` and a seen cancel, `quiet(&[ds])` is called before the function returns, so while the stream `s` is still held,
// and the second value is ms(Instant::now() - end) from the instant the cancel was observed.
```
The helpers above are condensed in layout only (the statements are as committed); `git show 8de979f6e` has the exact bytes. The file head comment names both tests, the new settings and the cells. `files()` gained `bf` and the new settings: with a folder, `BF.parquet` in it, `UNPLACED_TIMING_EXTENT_P` and `UNPLACED_TIMING_EXTENT_BF` are read by `extent_env` only by the second test, `expect`ed there. Stand-ins have a BF with the last row of each 500-row group without a box (`i % 500 == 499`), and P and BF use the stand-in extent of S. No figure of a run is in the source.

**Item 5, each cell as a stranger would read it.**
| cell | its two times | one wrong build that would pass its words |
|---|---|---|
| old four rows, "beside the statement started again and again" | tile: clock after the query is built, to the first batch; a second handle drains the statement in a loop, started 5 ms before the tile | none, since the name now says what it is |
| (a) tile alone | clock starts after `go()` (a no-op), ends at the first `Some(Ok)` of `next_into`; each start follows `quiet` on both handles | a build without `quiet` would pass its words; a cancelled "alone" tile would run into the next start and could give a false stop |
| (a) tile beside | the statement's thread raises the flag directly before its entry; the tile's clock starts when it sees the flag; ends at the first batch | the flag raised only after the entry returns, or the statement started after the tile had its batch: the rule reads "not met" for want of overlap. The printed count of statements that ended before the tile's first batch cannot tell this from the right build when the statement is longer than the tile; the barrier and the flag in `beside` do |
| (b) P, BF, near quarter | the same two times, a statement on the same file through its own second handle (two `open(path)` calls), printed as `mark met` | BF with a different sha256 would pass its words. The test does not check the hash, so the tester must (size 152,745,984, sha256 06be0232...55bee, from the amendment). With S's extent given for P, a tile with no rows panics at "ended without a batch" |
| (c) entry called to lease given back | `Instant` before the entry, to the first moment `active_leases()` is 0 after the drain | none that I see |
| (c) end of stream to lease given back | the instant `next_into` gave None, taken inside `drain_with_end`, to the same given-back instant | **A real limit:** the stream object is dropped as `drain_with_end` returns, before `quiet` asks. A build where the lease came back only on that drop would read as small as the engine's own release does. This figure cannot show which of the two it is; cell (d) can, since it holds the stream. |
| (d) lease after cancel | the instant the consumer got `EngineError::Cancelled`, to the first `active_leases()` of 0, with the stream still held (dropped at the function's return) | dropping the stream before asking would measure my drop. Another wrong build: counting from the request, not from the observed moment |

**What decides who gives the lease back, from the code** (`stream_inner` in `engine/src/stream.rs`): the lease is held inside the producer thread's closure. After the query ends, the closure decides it (`lease.release_healthy()` on a clean end, `drop(lease)` on an error such as a cancel) and only then sends the terminal. Its own comment says: "The lease is decided here and the terminal is NOT sent here." So the consumer's drop is not needed, and nothing is dropped before the lease is seen. In the stand-in run the lease was already given back at the first ask in (d), 0.002 ms by the loop. I did not need the fallback of dropping the stream first.

**Checks.** Floor first and last "/c above floor", "/d above floor" in `w-150-floor-first.txt`, `w-150-floor-last.txt`. Hold m-26 (`-MaxWaitMinutes 240`) granted, `rc=0`, released (`m-26-hold.txt`), script `r-122.sh`.

| command | exit | log | summary |
|---|---|---|---|
| `cargo fmt --all --manifest-path D:/wt/pa-build-1222/Cargo.toml -- --check` | 0 | w-151-fmt.log | clean (I also formatted the file by `rustfmt --edition 2021` and checked it) |
| `cargo clippy --locked -p spatial-engine --test unplaced_rows_timing` (the flags of my last round, no `-D warnings`) | 0 | w-152-clippy.log | 3 warning lines, the library's two earlier ones; none names this test |
| `cargo test --locked -p spatial-engine --test unplaced_rows_timing -- --ignored --test-threads=1 --nocapture` (debug, 3 trials, both tests) | 0 | w-153-standin.log | 2 passed, 0 failed. Both tests reached the end of their tables |

The stand-in table is below (stand-in figures, they mean nothing), and no stop was met, so the panic of a stop hid nothing: every row prints before the final assert.
```
R1 | one statement | stand-in: true | trials: 3 | extents S [2600000.0, 1200000.0, 2600601.0, 1200501.0] P [2600000.0, 1200000.0, 2600601.0, 1200501.0] BF [2600000.0, 1200000.0, 2600601.0, 1200501.0]
R1 | (a) first batch, S, near quarter, alone | p50 31.796 ms | p95 33.953 ms | no stop | no stop, reported
R1 | (a) first batch, S, near quarter, beside one statement | p50 36.471 ms | p95 38.562 ms | stop when p95 beside over p95 alone 33.953 by over a tenth and over 50 ms | stop met: false
R1 | (a) first batch, S, near quarter | the statement's own p50 15.054 ms | it ended before the tile's first batch in 3 of 3 trials
R1 | (a) first batch, S, 1/64 a, alone | p50 8.796 ms | p95 9.210 ms | no stop | no stop, reported
R1 | (a) first batch, S, 1/64 a, beside one statement | p50 11.712 ms | p95 16.825 ms | stop when p95 beside over p95 alone 9.210 by over a tenth and over 50 ms | stop met: false
R1 | (a) first batch, S, 1/64 a | the statement's own p50 17.344 ms | it ended before the tile's first batch in 0 of 3 trials
R1 | (a) first batch, S, 1/64 b, alone | p50 7.691 ms | p95 9.035 ms | no stop | no stop, reported
R1 | (a) first batch, S, 1/64 b, beside one statement | p50 11.348 ms | p95 11.452 ms | stop when p95 beside over p95 alone 9.035 by over a tenth and over 50 ms | stop met: false
R1 | (a) first batch, S, 1/64 b | the statement's own p50 14.130 ms | it ended before the tile's first batch in 0 of 3 trials
R1 | (a) first batch, S, 1/64 c, alone | p50 7.058 ms | p95 8.338 ms | no stop | no stop, reported
R1 | (a) first batch, S, 1/64 c, beside one statement | p50 12.731 ms | p95 13.176 ms | stop when p95 beside over p95 alone 8.338 by over a tenth and over 50 ms | stop met: false
R1 | (a) first batch, S, 1/64 c | the statement's own p50 15.470 ms | it ended before the tile's first batch in 0 of 3 trials
R1 | (b) first batch, P, near quarter, alone | p50 30.116 ms | p95 34.986 ms | no stop | no stop, reported
R1 | (b) first batch, P, near quarter, beside one statement | p50 33.808 ms | p95 43.745 ms | mark when p95 beside over p95 alone 34.986 by over a tenth and over 50 ms | mark met: false
R1 | (b) first batch, P, near quarter | the statement's own p50 18.896 ms | it ended before the tile's first batch in 3 of 3 trials
R1 | (b) first batch, BF, near quarter, alone | p50 29.959 ms | p95 33.431 ms | no stop | no stop, reported
R1 | (b) first batch, BF, near quarter, beside one statement | p50 42.473 ms | p95 42.638 ms | mark when p95 beside over p95 alone 33.431 by over a tenth and over 50 ms | mark met: false
R1 | (b) first batch, BF, near quarter | the statement's own p50 14.683 ms | it ended before the tile's first batch in 3 of 3 trials
R1 | (c) lease held, S, entry called to lease given back | p50 11.703 ms | p95 12.803 ms | no stop | no stop, reported
R1 | (c) lease held, S, end of stream to lease given back | p50 0.009 ms | p95 0.014 ms | no stop; p50 above 20 ms (goes to the advisor): false | no stop, reported
R1 | (c) lease held, P, entry called to lease given back | p50 13.378 ms | p95 17.210 ms | no stop | no stop, reported
R1 | (c) lease held, P, end of stream to lease given back | p50 0.013 ms | p95 0.019 ms | no stop; p50 above 20 ms (goes to the advisor): false | no stop, reported
R1 | (c) lease held, BA, entry called to lease given back | p50 17.522 ms | p95 18.217 ms | no stop | no stop, reported
R1 | (c) lease held, BA, end of stream to lease given back | p50 0.020 ms | p95 0.020 ms | no stop; p50 above 20 ms (goes to the advisor): false | no stop, reported
R1 | (d) P: requested at 6.684 ms (half of (c)'s p50 drain 13.369 ms) | 0 trial(s) ended before the request, made again | 0 ended after it with no cancel seen, no figure, not made again | 3 figures
R1 | (d) lease after cancel, P, cancel observed to lease given back (upper bound by the asking loop, stream still held) | p50 0.002 ms | p95 0.002 ms | no stop | no stop, reported
R1 | (d) BA: requested at 8.751 ms (half of (c)'s p50 drain 17.501 ms) | 0 trial(s) ended before the request, made again | 0 ended after it with no cancel seen, no figure, not made again | 3 figures
R1 | (d) lease after cancel, BA, cancel observed to lease given back (upper bound by the asking loop, stream still held) | p50 0.002 ms | p95 0.005 ms | no stop | no stop, reported
```
The first test's four renamed rows printed, in the same run, as "first batch, S, near quarter, beside the statement started again and again" and the same for 1/64 a, b and c, each "stop met: false" on the stand-ins.

**Lines.** By my script `w-112-count-main.mjs` (base: main 01998015ea3e686a9807ab581f9bb39f8eb6ba09, fixtures counted in) at 9fc4291d0: `{ files: 68, tests: 3496, inline: 286, product: 609, docs: 124 }`.
- Tests are 3,496 of 3,500 (3,488 without the 8 lines of `protocol/skp/tests/conformance/README.md`). The test file is 571 lines. I cut it from 613 to stay under the ceiling and made no other change for it.
- Files are 68 of 72: my 66, plus the form (Amendment 2, +23 lines) and `kernel/RESULTS.md` (+41 lines), which the script's classes count as product. My product is still 545 lines, and 545 + 23 + 41 = 609.

**Commit 2 (`kernel/RESULTS.md`).** Four row names renamed to "... beside the statement started again and again". The sentence under the table is in the words of the order (the apostrophes in 'beside the statement' are straight). `"beside" was the statement started again and again, not one statement` is in the "What was timed" paragraph after the tile's words, in parentheses. One sentence is after "Stops met" ("Cells with one statement are registered in Amendment 2 of the form and follow in a section of their own."). The paragraph "Beside the tile" is untouched. By script (`w-154-results.mjs`): undoing exactly my edits gives the file of c3f9fe924dc5bec951961253fa5a10e15cc6eab2 byte for byte (`true`), and the section's 174 number tokens in order equal the old ones (`true`).

**Exact command and environment for the tester** (PREFIX of the project, inside one shared hold, floor line first and last; the test is run by its exact name, so the drains and cancels do not run again):
```
UNPLACED_TIMING_FILES=<folder holding S.parquet P.parquet BA.parquet BF.parquet> \
UNPLACED_TIMING_EXTENT=2600003.2,1200003.2,2612676.8,1212636.8 \
UNPLACED_TIMING_EXTENT_P=2600000,1200000,2726480,1326440 \
UNPLACED_TIMING_EXTENT_BF=2600003.2,1200003.2,2612676.8,1212636.8 \
cargo test --release --locked -p spatial-engine --test unplaced_rows_timing \
  the_unplaced_rows_beside_one_statement_timed_series -- --ignored --exact --test-threads=1 --nocapture
```
The S extent is the one recorded in `kernel/RESULTS.md`. The P extent is the reviewer's, computed from the probe's `write_p`; I could not confirm it from the file. BF takes S's extent per the narrow read (point 5). The tester confirms both, and BF's size and sha256. The trials default to 20 when `UNPLACED_TIMING_TRIALS` is absent.

**Departures.**
- Ruling 28's cell (d) is in the same commit, as the order allowed.
- The helpers are shown condensed in the layout above; the committed bytes are rustfmt's.
- cell (c)'s second figure cannot tell "released before the end was seen" from "released at the stream's drop" (see item 5). (d) can.
- BF's hash is not checked by the test.
- I did not run `verify-cites`; no cite was added and the order did not ask for it.
- Push: `git -C D:/wt/pa-build-1222 push -q origin cut/covering-unplaced-rows` in its own call, no output. `ls-remote origin refs/heads/cut/covering-unplaced-rows` printed `9fc4291d02b1152a596cacc8682b6d537df11736`, the same as `git rev-parse HEAD`. Porcelain is 0 lines, and both floors printed "above floor" at the end.

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-a-a-tile-beside-one-statement-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: the worker's report on the second timed test of piece P-A, whole, as it arrived (22896 bytes, sha256 a47d47b5fb444cfee87298e8b7eef4e207f5afbfd976a5e83451e1fab7206544). The custodian checked that the published head is the one named, that each commit changes the one file named, and read the changed parts of the test. The stand-in figures in it measure nothing. The corrections to Amendment 2 of the form are the custodian's commit 88515cf69 on top of it.
