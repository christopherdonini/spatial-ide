// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! The timed series of the unplaced-rows statement, in two tests, both **ignored by default**: a
//! tester runs each by its exact name, in a release build, inside one shared hold, 20 trials a
//! cell after one uncounted run of each cell. No claim is made from the figures.
//!
//! - `the_unplaced_rows_timed_series`: R1 of `COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-
//!   PREREGISTRATION.md` (section 6): drains, a tile's first batch on S alone and beside the
//!   statement started again and again on a second handle, cancels, the lease.
//! - `the_unplaced_rows_beside_one_statement_timed_series`: Amendment 2's cells: (a) S and (b) P and
//!   BF, a tile alone and beside one statement started at the same moment (a stop; a mark); (c) the
//!   lease from the entry and from the end of the stream; (d) the lease after a cancel.
//!
//! Environment: `UNPLACED_TIMING_FILES`, a folder holding `S`, `P`, `BA` and `BF` as `.parquet`,
//! with `UNPLACED_TIMING_EXTENT` (`xmin,ymin,xmax,ymax` of S, in its own CRS) and, for the second
//! test, `UNPLACED_TIMING_EXTENT_P` and `UNPLACED_TIMING_EXTENT_BF` the same way;
//! `UNPLACED_TIMING_TRIALS`, 20 when absent. With no folder the tests write stand-in files, whose
//! stops mean nothing. A stop met panics at the end of the table: it is not tuned away.

use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Barrier, Mutex};
use std::time::{Duration, Instant};

use spatial_engine::cancel::CancelToken;
use spatial_engine::fixture::{write_geoparquet, FixtureSpec, GeometryMode, E_LO, N_LO};
use spatial_engine::wkb::encode_polygon;
use spatial_engine::{Bbox, Dataset, EngineError, ViewportQuery};

const STAND_IN_ROWS: usize = 3_000;
const STAND_IN_TRIALS: usize = 3;

struct Files {
    s: PathBuf,
    p: PathBuf,
    ba: PathBuf,
    bf: PathBuf,
    extent: [f64; 4],
    trials: usize,
    stand_in: bool,
}

/// A stand-in file: squares on a 60-wide grid; the rows where `is_unplaced` holds have no box.
fn stand_in(dir: &Path, name: &str, is_unplaced: fn(usize) -> bool) -> PathBuf {
    let rows = (0..STAND_IN_ROWS)
        .map(|i| {
            let (x, y) = (E_LO + 10.0 * (i % 60) as f64, N_LO + 10.0 * (i / 60) as f64);
            let ring = vec![
                [x, y],
                [x + 1.0, y],
                [x + 1.0, y + 1.0],
                [x, y + 1.0],
                [x, y],
            ];
            let bounds = if is_unplaced(i) {
                [f64::NAN; 4]
            } else {
                [x, y, x + 1.0, y + 1.0]
            };
            (encode_polygon(&[ring]), bounds)
        })
        .collect();
    let path = dir.join(format!("{name}.parquet"));
    write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::RowsWithBounds(rows),
            with_covering_bbox: true,
            row_group_rows: 500,
            ..Default::default()
        },
    )
    .expect("write the stand-in file");
    path
}

/// `xmin,ymin,xmax,ymax` from the environment variable `var`, if set.
fn extent_env(var: &str) -> Option<[f64; 4]> {
    let v: Vec<f64> = std::env::var(var)
        .ok()?
        .split(',')
        .map(|n| n.trim().parse().expect("a number"))
        .collect();
    Some([v[0], v[1], v[2], v[3]])
}

fn files() -> Files {
    let trials = |d: usize| {
        std::env::var("UNPLACED_TIMING_TRIALS")
            .ok()
            .and_then(|v| v.parse().ok())
            .unwrap_or(d)
    };
    match std::env::var("UNPLACED_TIMING_FILES") {
        Ok(dir) => Files {
            s: Path::new(&dir).join("S.parquet"),
            p: Path::new(&dir).join("P.parquet"),
            ba: Path::new(&dir).join("BA.parquet"),
            bf: Path::new(&dir).join("BF.parquet"),
            extent: extent_env("UNPLACED_TIMING_EXTENT").expect("UNPLACED_TIMING_EXTENT"),
            trials: trials(20),
            stand_in: false,
        },
        Err(_) => {
            let dir = std::env::temp_dir().join("spatial-engine-unplaced-timing");
            std::fs::create_dir_all(&dir).expect("folder");
            let extent = [
                E_LO,
                N_LO,
                E_LO + 601.0,
                N_LO + 10.0 * (STAND_IN_ROWS / 60) as f64 + 1.0,
            ];
            Files {
                s: stand_in(&dir, "S", |_| false),
                p: stand_in(&dir, "P", |i| i % 10 == 0),
                ba: stand_in(&dir, "BA", |_| true),
                bf: stand_in(&dir, "BF", |i| i % 500 == 499),
                extent,
                trials: trials(STAND_IN_TRIALS),
                stand_in: true,
            }
        }
    }
}

fn ms(d: Duration) -> f64 {
    d.as_secs_f64() * 1000.0
}

/// The nearest-rank percentile of `v`, in milliseconds.
fn pct(v: &[f64], p: f64) -> f64 {
    let mut s = v.to_vec();
    s.sort_by(|a, b| a.partial_cmp(b).unwrap());
    s[((p * s.len() as f64).ceil() as usize).clamp(1, s.len()) - 1]
}

/// The statement drained: the instant before its entry is called, and the one `next_into` gave None.
fn drain_with_end(ds: &Dataset) -> (Instant, Instant) {
    let t = Instant::now();
    let mut s = ds
        .stream_unplaced_rows_with_cancel(None, None, None, CancelToken::new())
        .expect("the statement opens");
    let mut buf = Vec::new();
    while let Some(item) = s.next_into(&mut buf) {
        item.expect("a batch");
        buf.clear();
    }
    (t, Instant::now())
}

fn drain_statement(ds: &Dataset) -> Duration {
    let (t, end) = drain_with_end(ds);
    end - t
}

/// Wait until no lease is held on any of `ds`: a dropped tile runs on a moment (a quiet start).
fn quiet(ds: &[&Dataset]) {
    let t = Instant::now();
    while ds.iter().any(|d| d.connections().active_leases() != 0) {
        assert!(t.elapsed() < Duration::from_secs(60), "a lease stayed held");
        std::thread::yield_now();
    }
}

struct Table {
    stops: Vec<String>,
}

impl Table {
    /// One line per cell, its stop printed from the comparison it names.
    fn row(&mut self, cell: &str, p50: f64, p95: f64, rule: &str, met: Option<bool>) {
        let verdict = match met {
            Some(m) => format!("stop met: {m}"),
            None => "no stop, reported".to_string(),
        };
        println!("R1 | {cell} | p50 {p50:.3} ms | p95 {p95:.3} ms | {rule} | {verdict}");
        if met == Some(true) {
            self.stops.push(cell.to_string());
        }
    }

    fn over(&mut self, cell: &str, v: &[f64], rule: &str, met: Option<bool>) {
        self.row(cell, pct(v, 0.5), pct(v, 0.95), rule, met);
    }
}

/// The areas of a tile: the near quarter (at the corner of xmin and ymin, as in the trial), three 1/64.
fn areas([x0, y0, x1, y1]: [f64; 4]) -> [(&'static str, [f64; 4]); 4] {
    let (w, h) = (x1 - x0, y1 - y0);
    let small = |fx: f64, fy: f64| {
        [
            x0 + w * fx,
            y0 + h * fy,
            x0 + w * (fx + 0.125),
            y0 + h * (fy + 0.125),
        ]
    };
    [
        ("near quarter", [x0, y0, x0 + w * 0.5, y0 + h * 0.5]),
        ("1/64 a", small(0.1, 0.1)),
        ("1/64 b", small(0.5, 0.3)),
        ("1/64 c", small(0.7, 0.8)),
    ]
}

/// A tile's first batch over `area`: clock started when `go` returns; the instant it came is given.
fn first_batch_at(ds: &Dataset, area: [f64; 4], go: impl FnOnce()) -> (f64, Instant) {
    let q = ViewportQuery::viewport(
        Bbox {
            xmin: area[0],
            ymin: area[1],
            xmax: area[2],
            ymax: area[3],
        },
        ds.crs().identifier().to_string(),
    );
    go();
    let t = Instant::now();
    let mut s = ds
        .stream_with_cancel(&q, CancelToken::new())
        .expect("the tile opens");
    let mut buf = Vec::new();
    match s.next_into(&mut buf) {
        Some(Ok(_)) => {}
        Some(Err(e)) => panic!("the tile over {area:?} gave an error, not a batch: {e}"),
        None => panic!("the tile over {area:?} ended without a batch"),
    }
    let e = t.elapsed();
    (ms(e), t + e)
}

/// One tile beside one statement on a second handle: both threads ready, the statement's raises a
/// flag directly before its entry, the tile's clock starts on seeing it. Gives the tile's time, the
/// statement's own, and whether the statement ended before the tile's first batch.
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
            while !flag.load(Ordering::SeqCst) {
                std::hint::spin_loop();
            }
        });
        let (t, end) = statement.join().unwrap();
        (tile_ms, ms(end - t), end < at)
    })
}

/// Cell (a) or (b): a tile alone, then beside one statement on `stmt`; one uncounted trial first.
fn beside_cell(
    table: &mut Table,
    cell: &str,
    tile: &Dataset,
    stmt: &Dataset,
    area: [f64; 4],
    trials: usize,
    stop: bool,
) {
    let (mut alone, mut with, mut own, mut ended) = (vec![], vec![], vec![], 0);
    for trial in 0..=trials {
        quiet(&[tile, stmt]);
        let a = first_batch_at(tile, area, || {}).0;
        quiet(&[tile, stmt]);
        let (b, o, e) = beside(tile, stmt, area);
        if trial > 0 {
            alone.push(a);
            with.push(b);
            own.push(o);
            ended += usize::from(e);
        }
    }
    let (pa, pb) = (pct(&alone, 0.95), pct(&with, 0.95));
    let (a50, b50) = (pct(&alone, 0.5), pct(&with, 0.5));
    table.row(&format!("{cell}, alone"), a50, pa, "no stop", None);
    let met = pb > pa * 1.1 && pb - pa > 50.0;
    let word = if stop { "stop" } else { "mark" };
    let name = format!("{cell}, beside one statement");
    println!("R1 | {name} | p50 {b50:.3} ms | p95 {pb:.3} ms | {word} when p95 beside over p95 alone {pa:.3} by over a tenth and over 50 ms | {word} met: {met}");
    if stop && met {
        table.stops.push(name);
    }
    println!("R1 | {cell} | the statement's own p50 {:.3} ms | it ended before the tile's first batch in {ended} of {trials} trials", pct(&own, 0.5));
}

/// One cancel trial of the statement over `ds`, cancelled `after` its entry was called: `Ok` the
/// latency; `Err(None)` it ended complete before the request; `Err(Some(ms))` it ended complete `ms`
/// after it. With `lease`, the second figure is the cancel observed to the lease given back, asked
/// with the stream still held (NaN otherwise).
fn cancel_latency(ds: &Dataset, after: Duration, lease: bool) -> (Result<f64, Option<f64>>, f64) {
    let cancel = CancelToken::new();
    let at: Arc<Mutex<Option<Instant>>> = Arc::new(Mutex::new(None));
    let t0 = Instant::now();
    let mut s = ds
        .stream_unplaced_rows_with_cancel(None, None, None, cancel.clone())
        .expect("the statement opens");
    let (c, a) = (cancel.clone(), at.clone());
    let asker = std::thread::spawn(move || {
        while t0.elapsed() < after {
            std::thread::yield_now();
        }
        *a.lock().unwrap() = Some(Instant::now());
        c.cancel();
    });
    let mut buf = Vec::new();
    let (end, cancelled) = loop {
        match s.next_into(&mut buf) {
            Some(Ok(_)) => buf.clear(),
            Some(Err(EngineError::Cancelled)) => break (Instant::now(), true),
            Some(Err(e)) => panic!("an unexpected end: {e}"),
            None => break (Instant::now(), false),
        }
    };
    let given_back = if lease && cancelled {
        quiet(&[ds]);
        ms(Instant::now() - end)
    } else {
        f64::NAN
    };
    asker.join().unwrap();
    let requested = (*at.lock().unwrap()).expect("the request was made");
    let l = ms(end.saturating_duration_since(requested));
    let result = match (cancelled, end < requested) {
        (true, _) => Ok(l),
        (_, true) => Err(None),
        _ => Err(Some(l)),
    };
    (result, given_back)
}

#[test]
#[ignore = "the timed series: a tester runs it in a release build inside one shared hold"]
fn the_unplaced_rows_timed_series() {
    let f = files();
    println!(
        "R1 | files: {} | trials: {}",
        if f.stand_in {
            "stand-in, the stops mean nothing"
        } else {
            "the trial's"
        },
        f.trials
    );
    let (s, p, ba) = (
        Dataset::open(&f.s).expect("S"),
        Dataset::open(&f.p).expect("P"),
        Dataset::open(&f.ba).expect("BA"),
    );
    let mut table = Table { stops: vec![] };
    let mut p50s = std::collections::HashMap::new();

    // Drain: the entry called, to the end. One uncounted run of each cell first.
    for (name, ds, limit) in [("S", &s, 61.8), ("P", &p, 501.3), ("BA", &ba, 1563.8)] {
        drain_statement(ds);
        let v: Vec<f64> = (0..f.trials).map(|_| ms(drain_statement(ds))).collect();
        let (p50, p95) = (pct(&v, 0.5), pct(&v, 0.95));
        p50s.insert(name, p50);
        table.row(
            &format!("drain {name}, no filter"),
            p50,
            p95,
            &format!("stop when p95 above {limit} ms"),
            Some(p95 > limit),
        );
    }
    // BA ends complete, with a count of 0 and the limit not reached (P4).
    let mut st = ba
        .stream_unplaced_rows_with_cancel(None, None, None, CancelToken::new())
        .unwrap();
    let mut buf = Vec::new();
    while let Some(item) = st.next_into(&mut buf) {
        item.expect("a batch");
        buf.clear();
    }
    let outcome = st.stats().unplaced_rows_outcome().expect("an outcome");
    println!(
        "R1 | BA ends with count {} and limit reached {}",
        outcome.unread_rows, outcome.row_limit_reached
    );

    // The tile's first batch on S, alone and beside the statement started again and again on a
    // second handle (not one statement; that is the second test's).
    for (name, area) in areas(f.extent) {
        let (mut alone, mut beside) = (vec![], vec![]);
        for trial in 0..=f.trials {
            let a = first_batch_at(&s, area, || {}).0;
            let running = Arc::new(AtomicBool::new(true));
            let r = running.clone();
            let ds = Dataset::open(&f.s).expect("S again");
            let busy = std::thread::spawn(move || {
                while r.load(Ordering::SeqCst) {
                    drain_statement(&ds);
                }
            });
            std::thread::sleep(Duration::from_millis(5));
            let b = first_batch_at(&s, area, || {}).0;
            running.store(false, Ordering::SeqCst);
            busy.join().unwrap();
            if trial > 0 {
                alone.push(a);
                beside.push(b);
            }
        }
        let (pa, pb) = (pct(&alone, 0.95), pct(&beside, 0.95));
        let (cell, p50) = (format!("first batch, S, {name}, alone"), pct(&alone, 0.5));
        table.row(&cell, p50, pa, "no stop", None);
        let met = pb > pa * 1.1 && pb - pa > 50.0;
        table.row(&format!("first batch, S, {name}, beside the statement started again and again"), pct(&beside, 0.5), pb, &format!("stop when p95 beside {pb:.3} exceeds p95 alone {pa:.3} by over a tenth and over 50 ms"), Some(met));
    }

    // Cancel on P and BA, requested at half of the same series' p50 drain of that file.
    for (name, ds) in [("P", &p), ("BA", &ba)] {
        let after = Duration::from_secs_f64(p50s[name] / 2000.0);
        let _ = cancel_latency(ds, after, false); // the uncounted run
        let (mut v, mut before, mut late, mut late_max) = (vec![], 0, 0, 0.0_f64);
        while v.len() < f.trials {
            match cancel_latency(ds, after, false).0 {
                Ok(l) => v.push(l),
                Err(None) => before += 1,
                // Ended after the request, cancel never seen: counted, a lower bound.
                Err(Some(l)) => {
                    v.push(l);
                    (late, late_max) = (late + 1, late_max.max(l));
                }
            }
            assert!(before < 1000, "the stream always ended before the request");
        }
        let p95 = pct(&v, 0.95);
        println!("R1 | cancel {name}: {before} trial(s) ended before the request, made again; {late} ended after it with no cancel seen, counted and not made again, longest {late_max:.3} ms (lower bounds of the cancel's time)");
        table.row(
            &format!("cancel on {name}"),
            pct(&v, 0.5),
            p95,
            "stop when p95 at or above 100 ms",
            Some(p95 >= 100.0),
        );
    }

    // Lease held: the entry called, to the lease given back. Reported.
    for (name, ds) in [("S", &s), ("P", &p), ("BA", &ba)] {
        let mut v: Vec<f64> = (0..=f.trials)
            .map(|_| {
                let t = Instant::now();
                drain_statement(ds);
                while ds.connections().active_leases() != 0 {
                    std::thread::yield_now();
                }
                ms(t.elapsed())
            })
            .collect();
        v.remove(0); // the first run is the uncounted one
        table.row(
            &format!("lease held, {name}"),
            pct(&v, 0.5),
            pct(&v, 0.95),
            "no stop",
            None,
        );
    }

    assert!(
        table.stops.is_empty(),
        "a stop is met in: {:?}; the piece stops and the figures go to the advisor",
        table.stops
    );
}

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
        beside_cell(
            &mut table,
            &cell,
            &tile,
            &stmt,
            areas(ext)[0].1,
            f.trials,
            false,
        );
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
        table.over(
            &format!("{cell}, entry called to lease given back"),
            &col(0),
            "no stop",
            None,
        );
        let over = pct(&col(1), 0.5) > 20.0;
        let rule = format!("no stop; p50 above 20 ms (goes to the advisor): {over}");
        table.over(
            &format!("{cell}, end of stream to lease given back"),
            &col(1),
            &rule,
            None,
        );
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
    assert!(
        stops.is_empty(),
        "a stop is met in: {stops:?}; the figures go to the advisor"
    );
}
