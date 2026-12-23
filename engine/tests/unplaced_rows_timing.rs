// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! R1 of `COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md` (section 6): the timed
//! series of the unplaced-rows statement. **Ignored by default**; a tester runs it in a release
//! build, inside one shared hold, with the trial's files S, P and BA, 20 trials a cell, after one
//! uncounted run of each cell. It makes no claim: the figures go to `kernel/RESULTS.md` and no
//! docs/08 claim is made from them.
//!
//! Environment: `UNPLACED_TIMING_FILES`, a folder holding `S.parquet`, `P.parquet` and
//! `BA.parquet`, with `UNPLACED_TIMING_EXTENT` (`xmin,ymin,xmax,ymax` of S, in its own CRS);
//! `UNPLACED_TIMING_TRIALS`, 20 when absent. With no folder the test writes small stand-in files
//! of its own and says so; the stops are then still printed, from their comparisons, and mean
//! nothing. A stop met panics at the end of the table: it is not tuned away.

use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex};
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
    extent: [f64; 4],
    trials: usize,
    stand_in: bool,
}

/// A stand-in file: `STAND_IN_ROWS` squares on a 60-wide grid, every `unplaced_every`th with no
/// stored box (0: none is unplaced; 1: all are).
fn stand_in(dir: &Path, name: &str, unplaced_every: usize) -> PathBuf {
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
            let unplaced = unplaced_every != 0 && i % unplaced_every == 0;
            let bounds = if unplaced {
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

fn files() -> Files {
    let trials = |d: usize| {
        std::env::var("UNPLACED_TIMING_TRIALS")
            .ok()
            .and_then(|v| v.parse().ok())
            .unwrap_or(d)
    };
    match std::env::var("UNPLACED_TIMING_FILES") {
        Ok(dir) => {
            let extent = std::env::var("UNPLACED_TIMING_EXTENT").expect("UNPLACED_TIMING_EXTENT");
            let v: Vec<f64> = extent
                .split(',')
                .map(|n| n.trim().parse().expect("a number"))
                .collect();
            Files {
                s: Path::new(&dir).join("S.parquet"),
                p: Path::new(&dir).join("P.parquet"),
                ba: Path::new(&dir).join("BA.parquet"),
                extent: [v[0], v[1], v[2], v[3]],
                trials: trials(20),
                stand_in: false,
            }
        }
        Err(_) => {
            let dir = std::env::temp_dir().join("spatial-engine-unplaced-timing");
            std::fs::create_dir_all(&dir).expect("folder");
            Files {
                s: stand_in(&dir, "S", 0),
                p: stand_in(&dir, "P", 10),
                ba: stand_in(&dir, "BA", 1),
                extent: [
                    E_LO,
                    N_LO,
                    E_LO + 601.0,
                    N_LO + 10.0 * (STAND_IN_ROWS / 60) as f64 + 1.0,
                ],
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

/// The statement from the call of its entry to the end of its stream.
fn drain_statement(ds: &Dataset) -> Duration {
    let t = Instant::now();
    let mut s = ds
        .stream_unplaced_rows_with_cancel(None, None, None, CancelToken::new())
        .expect("the statement opens");
    let mut buf = Vec::new();
    while let Some(item) = s.next_into(&mut buf) {
        item.expect("a batch");
        buf.clear();
    }
    t.elapsed()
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
}

/// The time to the first batch of an ordinary tile over `area`.
fn first_batch(ds: &Dataset, area: [f64; 4]) -> f64 {
    let q = ViewportQuery::viewport(
        Bbox {
            xmin: area[0],
            ymin: area[1],
            xmax: area[2],
            ymax: area[3],
        },
        ds.crs().identifier().to_string(),
    );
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
    ms(t.elapsed())
}

/// One cancel trial: the stream of the statement over `ds`, cancelled `after` its entry was
/// called. `Ok` is the latency. `Err(None)`: the stream ended complete before the request.
/// `Err(Some(ms))`: the request was made and it still ended complete, `ms` after it.
fn cancel_latency(ds: &Dataset, after: Duration) -> Result<f64, Option<f64>> {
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
    asker.join().unwrap();
    let requested = (*at.lock().unwrap()).expect("the request was made");
    let l = ms(end.saturating_duration_since(requested));
    if cancelled {
        Ok(l)
    } else if end < requested {
        Err(None)
    } else {
        Err(Some(l))
    }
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

    // The tile's first batch on S, alone and beside the statement: the near quarter (the quarter at
    // the corner of xmin and ymin, as in the trial) and three of 1/64.
    let [x0, y0, x1, y1] = f.extent;
    let (w, h) = (x1 - x0, y1 - y0);
    let quarter = [x0, y0, x0 + w * 0.5, y0 + h * 0.5];
    let small = |fx: f64, fy: f64| {
        [
            x0 + w * fx,
            y0 + h * fy,
            x0 + w * (fx + 0.125),
            y0 + h * (fy + 0.125),
        ]
    };
    let tiles = [
        ("near quarter", quarter),
        ("1/64 a", small(0.1, 0.1)),
        ("1/64 b", small(0.5, 0.3)),
        ("1/64 c", small(0.7, 0.8)),
    ];
    for (name, area) in tiles {
        let (mut alone, mut beside) = (vec![], vec![]);
        for trial in 0..=f.trials {
            let a = first_batch(&s, area);
            let running = Arc::new(AtomicBool::new(true));
            let r = running.clone();
            let ds = Dataset::open(&f.s).expect("S again");
            let busy = std::thread::spawn(move || {
                while r.load(Ordering::SeqCst) {
                    drain_statement(&ds);
                }
            });
            std::thread::sleep(Duration::from_millis(5));
            let b = first_batch(&s, area);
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
        table.row(&format!("first batch, S, {name}, beside"), pct(&beside, 0.5), pb, &format!("stop when p95 beside {pb:.3} exceeds p95 alone {pa:.3} by over a tenth and over 50 ms"), Some(met));
    }

    // Cancel on P and BA, requested at half of the same series' p50 drain of that file.
    for (name, ds) in [("P", &p), ("BA", &ba)] {
        let after = Duration::from_secs_f64(p50s[name] / 2000.0);
        let _ = cancel_latency(ds, after); // the uncounted run
        let (mut v, mut before, mut late, mut late_max) = (vec![], 0, 0, 0.0_f64);
        while v.len() < f.trials {
            match cancel_latency(ds, after) {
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
