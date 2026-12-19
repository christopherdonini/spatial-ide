// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! R6 of `NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md` (section 6,
//! Amendment 1 item 3): what a float filter's NaN check costs one area query, measured on the
//! engine's own stream, `Dataset::stream_with_cancel`, in a release build. Both tests are ignored
//! and the figures claim nothing (no docs/08 budget).
//!
//! `write_the_two_files` writes, once, into the folder `NAN_R6_FILES` names: S' (the reference spec,
//! `AttributeMode::MultiType`, filter `area > 4980.356077036669`, no NaN) and FW (the same geometry
//! spec, `AttributeMode::FilterWitness`, filter `"f64" > 1`, NaN held). `the_timed_series` opens each
//! file anew per trial (untimed), runs a first stream and a later stream, and times each from the
//! stream call to its first batch and to the end of its drain: one warm-up, then 31 trials, the two
//! files in turn. Rows delivered are checked against an independent count. A second series runs
//! with a trace on and reads the `PRODUCER_STARTED` and `SQL_PREPARED` marks, which bracket the
//! setting, the check and the RESET together with the prepare (form section 2.7).

use std::fs::File;
use std::path::{Path, PathBuf};
use std::time::Instant;

use arrow::array::AsArray;
use arrow::datatypes::Float64Type;
use parquet::arrow::arrow_reader::ParquetRecordBatchReaderBuilder;
use parquet::arrow::ProjectionMask;

use spatial_engine::cancel::CancelToken;
use spatial_engine::fixture::{
    area_for, filter_witness_f64, write_geoparquet_cancellable, AttributeMode, FixtureSpec,
    LicenseMode,
};
use spatial_engine::trace::{self, TraceKey, PRODUCER_STARTED, SQL_PREPARED};
use spatial_engine::{AdmittedPredicate, Bbox, Dataset, ViewportQuery};

// The reference spec of kernel/tests/first_batch_factorial.rs, restated (its constants are private).
const FEATURES: usize = 100_000;
const SEED: u64 = 0x5EED_2056_0000_0007;
const CELL_M: f64 = 40.0;
const E_LO: f64 = 2_600_000.0;
const N_LO: f64 = 1_200_000.0;
const TRIALS: usize = 31;
const STREAMS: [&str; 2] = ["first", "later"];
const CLOCKS: [&str; 2] = ["first_batch", "drain"];

fn spec_sprime() -> FixtureSpec {
    FixtureSpec {
        features: FEATURES,
        avg_vertices: 100,
        hole_every: 7,
        seed: SEED,
        chunk: 8_192,
        row_group_rows: 8_192,
        license: LicenseMode::DeclaredBySource,
        attributes: AttributeMode::MultiType,
        ..Default::default()
    }
}

fn spec_fw() -> FixtureSpec {
    FixtureSpec {
        attributes: AttributeMode::FilterWitness,
        ..spec_sprime()
    }
}

fn files_dir() -> PathBuf {
    PathBuf::from(std::env::var("NAN_R6_FILES").expect("NAN_R6_FILES names the files folder"))
}

/// Per row group: (rows, rows of `col` holding NaN). Read with the parquet crate, not SQL, so no
/// optimizer shortcut stands between the count and the values.
fn nan_groups(path: &Path, col: &str) -> Vec<(u64, u64)> {
    let open = || ParquetRecordBatchReaderBuilder::try_new(File::open(path).unwrap()).unwrap();
    (0..open().metadata().num_row_groups())
        .map(|g| {
            let b = open();
            let mask = ProjectionMask::columns(b.parquet_schema(), [col]);
            let b = b.with_projection(mask).with_row_groups(vec![g]);
            let (mut rows, mut nans) = (0u64, 0u64);
            for batch in b.build().unwrap() {
                let a = batch
                    .unwrap()
                    .column(0)
                    .as_primitive::<Float64Type>()
                    .clone();
                rows += a.len() as u64;
                nans += a.values().iter().filter(|v| v.is_nan()).count() as u64;
            }
            (rows, nans)
        })
        .collect()
}

#[test]
#[ignore]
fn write_the_two_files() {
    for (name, spec, col) in [
        ("sprime.parquet", spec_sprime(), "area"),
        ("fw.parquet", spec_fw(), "f64"),
    ] {
        let path = files_dir().join(name);
        assert!(!path.exists(), "{name} exists; this never overwrites");
        write_geoparquet_cancellable(&path, &spec, &CancelToken::new(), None).expect("write");
        println!(
            "FILE {name} size={}",
            std::fs::metadata(&path).unwrap().len()
        );
        let groups = nan_groups(&path, col);
        for (g, (rows, nans)) in groups.iter().enumerate() {
            println!("ROWGROUP file={name} group={g} rows={rows} nan_rows_in_{col}={nans}");
        }
        let (nan_rows, held) = (
            groups.iter().map(|g| g.1).sum::<u64>(),
            groups.iter().filter(|g| g.1 > 0).count(),
        );
        println!("NAN file={name} column={col} nan_rows={nan_rows} groups_holding_nan={held}");
        println!("GROUPS file={name} total={}", groups.len());
    }
}

/// The far-quarter area of kernel/tests/first_batch_factorial.rs (`ViewId::FarQuarter`, `edge`), and
/// the ids (raster order, id = row * cols + column) whose cells it selects, by the file's own grid.
fn far_quarter() -> (Bbox, Vec<u64>) {
    let cols = (FEATURES as f64).sqrt().ceil();
    let edge = ((cols as usize / 2) as f64) * CELL_M + CELL_M / 2.0;
    let top = N_LO + (cols - 1.0) * CELL_M + CELL_M / 2.0;
    let (xmin, ymin, xmax, ymax) = (E_LO, top - edge, E_LO + edge, top);
    let (cols, last) = (cols as u64, cols as u64 / 2);
    let ids = ((cols - 1 - last)..cols)
        .flat_map(|j| (0..=last).map(move |c| j * cols + c))
        .filter(|id| *id < FEATURES as u64)
        .collect();
    (
        Bbox {
            xmin,
            ymin,
            xmax,
            ymax,
        },
        ids,
    )
}

struct Case {
    name: &'static str,
    file: &'static str,
    filter: &'static str,
    expected: u64,
}

fn open_query(c: &Case, bbox: Bbox) -> (Dataset, ViewportQuery) {
    let ds = Dataset::open(files_dir().join(c.file)).expect("open");
    let admitted = AdmittedPredicate::admit(c.filter, &ds)
        .unwrap_or_else(|e| panic!("admission refused `{}`: {e}", c.filter));
    let q = ViewportQuery::viewport(bbox, ds.crs().identifier().to_string());
    (ds, q.with_filter(admitted))
}

/// One stream, timed from the stream call: (first batch us, end of drain us, rows delivered).
fn one_stream(ds: &Dataset, q: &ViewportQuery) -> (u64, u64, u64) {
    let mut buf = Vec::new();
    let t = Instant::now();
    let mut s = ds.stream_with_cancel(q, CancelToken::new()).unwrap();
    let (mut first, mut rows) = (None, 0u64);
    while let Some(info) = s.next_into(&mut buf) {
        let info = info.expect("batch");
        first.get_or_insert(t.elapsed().as_micros() as u64);
        rows += info.rows as u64;
        buf.clear();
    }
    let end = t.elapsed().as_micros() as u64;
    (first.expect("a batch"), end, rows)
}

/// Nearest rank over the logged values: p50 is the 16th and p95 the 30th of 31.
fn fig(file: &str, what: &str, v: &[u64]) {
    let (mut s, n) = (v.to_vec(), v.len());
    s.sort();
    let rank = |p: usize| s[(p * n + 99) / 100 - 1];
    let (p50, p95, mn, mx) = (rank(50), rank(95), s[0], s[n - 1]);
    println!("FIGURE file={file} {what} n={n} p50_us={p50} p95_us={p95} min_us={mn} max_us={mx}");
}

/// A traced stream: (first batch us, `PRODUCER_STARTED` to `SQL_PREPARED` us), `None` if the trace
/// cannot give the span. A fresh trace per stream, so the span is that stream's own.
fn traced(ds: &Dataset, q: &ViewportQuery) -> Option<(u64, u64)> {
    let guard = trace::start(TraceKey::default()).expect("no other trace is running");
    let (fb, _, _) = one_stream(ds, q);
    let tr = guard.trace();
    let span = tr.segment_ms(PRODUCER_STARTED, SQL_PREPARED)?;
    (tr.dropped() == 0).then_some((fb, (span * 1000.0).round() as u64))
}

#[test]
#[ignore]
fn the_timed_series() {
    let (bbox, ids) = far_quarter();
    let (
        Bbox {
            xmin,
            ymin,
            xmax,
            ymax,
        },
        n_area,
    ) = (bbox, ids.len());
    println!("AREA xmin={xmin} ymin={ymin} xmax={xmax} ymax={ymax} rows_in_area={n_area}");
    let witness = |id: &u64| {
        let v = filter_witness_f64(*id);
        v.is_nan() || v > 1.0
    };
    let s_rows = ids
        .iter()
        .filter(|i| area_for(SEED, **i) > 4980.356077036669);
    let cases = [
        Case {
            name: "sprime",
            file: "sprime.parquet",
            filter: "area > 4980.356077036669",
            expected: s_rows.count() as u64,
        },
        Case {
            name: "fw",
            file: "fw.parquet",
            filter: "\"f64\" > 1",
            expected: ids.iter().filter(|i| witness(*i)).count() as u64,
        },
    ];
    for c in &cases {
        let (n, f, e) = (c.name, c.filter, c.expected);
        println!("EXPECTED file={n} filter={f} rows={e}");
        assert!(e > 0, "an empty expected set measures nothing");
    }

    // One warm-up, not counted: rows delivered must equal the independent count before any timing.
    for c in &cases {
        let (ds, q) = open_query(c, bbox);
        for s in STREAMS {
            let (fb, dr, rows) = one_stream(&ds, &q);
            let n = c.name;
            println!("WARMUP file={n} stream={s} first_batch_us={fb} drain_us={dr} rows={rows}");
            assert_eq!(rows, c.expected, "{n} rows delivered");
        }
    }

    let mut v: [[[Vec<u64>; 2]; 2]; 2] = Default::default();
    for t in 0..TRIALS {
        for ci in if t % 2 == 0 { [0, 1] } else { [1, 0] } {
            let c = &cases[ci];
            let (ds, q) = open_query(c, bbox);
            for (si, s) in STREAMS.iter().enumerate() {
                let (fb, dr, rows) = one_stream(&ds, &q);
                let n = c.name;
                println!("TRIAL file={n} trial={t} stream={s} first_batch_us={fb} drain_us={dr} rows={rows}");
                assert_eq!(rows, c.expected, "{n} trial {t} rows");
                v[ci][si][0].push(fb);
                v[ci][si][1].push(dr);
            }
        }
    }
    for (ci, c) in cases.iter().enumerate() {
        for (si, s) in STREAMS.iter().enumerate() {
            for (ki, k) in CLOCKS.iter().enumerate() {
                fig(c.name, &format!("stream={s} clock={k}"), &v[ci][si][ki]);
            }
        }
    }

    // The traced series: its own trials, so the series above ran with no trace on. `rest` is a
    // first stream's first batch less its span; `later` is the later stream's own span.
    let mut tv: [[Vec<u64>; 3]; 2] = Default::default();
    for t in 0..TRIALS {
        for ci in if t % 2 == 0 { [0, 1] } else { [1, 0] } {
            let (n, (ds, q)) = (cases[ci].name, open_query(&cases[ci], bbox));
            let (Some((a, s1)), Some((b, s2))) = (traced(&ds, &q), traced(&ds, &q)) else {
                println!("TRACED file={n} trial={t} cannot: no span or dropped marks");
                continue;
            };
            let rest = a.saturating_sub(s1);
            println!("TRACED file={n} trial={t} first_batch_us={a} span_us={s1} rest_us={rest} later_first_batch_us={b} later_span_us={s2}");
            [s1, rest, s2]
                .iter()
                .enumerate()
                .for_each(|(i, x)| tv[ci][i].push(*x));
        }
    }
    for (ci, c) in cases.iter().enumerate() {
        for (i, what) in ["first_span", "first_rest", "later_span"]
            .iter()
            .enumerate()
        {
            fig(c.name, &format!("traced {what}"), &tv[ci][i]);
        }
    }
}
