NAN R6: PUBLISHED f83186d853a175509ce5e356f1cfe99f9e66c819; FW NaN rows 14285 in 13 of 13 row groups; rows S′ 12494, FW 17934; first stream p50/p95 µs, first batch: S′ 78955/91123, FW 117120/130413; drain: S′ 110724/130884, FW 171292/190421; later streams, first batch: S′ 68465/77835, FW 110145/119944; check apart from the first stream yes (by trace marks, with the limit in the trace section below); ceilings held yes; fmt exit 0; cites exit 0

Model and context: I observe myself running as Sonnet 5.5 (claude-sonnet-5-5). I used no model override and had no context handoff. No token-usage figure is at hand.

The four failure classes, as they apply to this harness:
- It uses the interface the product exposes: `Dataset::open`, `AdmittedPredicate::admit`, `Dataset::stream_with_cancel` and `BatchStream::next_into`.
- Every result claim points to a table or report that exists.
- The entry's lines describe what was measured at build fee324647226dbed50842f8eda3c240c824073bb plus the harness commit.
- The timed test reaches its assertions. Rows delivered must equal an independent count, in the warm-up before any timing and in every trial.

## 1. Step 1 (r-01-before.txt, quoted)
```
== head
fee324647226dbed50842f8eda3c240c824073bb
exit=0
== status
exit=0
== fetch
exit=0
fee324647226dbed50842f8eda3c240c824073bb
exit=0
== clang-cl
/c/Program Files/LLVM/bin/clang-cl
exit=0
== floor
/c above floor
/d above floor
```
- Machine status before work (r-02): "holds none / bookings none". Its wrapper `timeout 60` ended at exit=124 even though the script had printed both lines.
- The floor check read "above floor" for both drives at every step boundary I ran (before the build, after each cargo call, after the run, at the end).

## 2. The harness
- Path: engine/tests/nan_filter_cost.rs.
- Final size: 295 lines, 11519 B.
- SHA-256: `deef7a9864a6bf64a4d6b6698266cb1a733bf7a9739fbcc8133be37aaed4109c`.
- It is rustfmt-formatted. Earlier hashes: v1 3e2d5b6f…, v2 11a1c288… (the build that ran), v3 deef7a98… (committed). They differ only by the removal of an unused import, `Array`, which the first build warned about.

```rust
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 [the copyright holder's name; withheld by the custodian] and the Spatial IDE contributors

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
```

## 3. The two files (D:/wt-data/nan-r6-1219/files)
Both have 13 row groups: groups 0 to 11 hold 8192 rows each and group 12 holds 1696. sha256sum on the files after the run equals the hashes below.
- **S′:** D:/wt-data/nan-r6-1219/files/sprime.parquet
  - 252380489 B.
  - SHA-256 `0262f85700b84627bdbab49cdc97fb0d795e031fae4e8e3b06a554331f4deab4`.
  - Float64 `area` holds 0 NaN rows in 0 of 13 row groups.
- **FW:** D:/wt-data/nan-r6-1219/files/fw.parquet
  - 151684966 B.
  - SHA-256 `6510bba715d1d3e88098a6606878917a49789fc8dbb109d0d7c117e72fcae8c7`.
  - Float64 `f64` holds 14285 NaN rows in 13 of 13 row groups.
  - NaN rows per group, in order: 1170, 1170, 1171, 1170, 1170, 1170, 1171, 1170, 1170, 1171, 1170, 1170, 242.
  - The `FilterWitness` mode gave a column holding NaN at this size, so invalidator 6 did not fire.

## 4. The area and rows delivered
- Area (far quarter, the arithmetic of `ViewId::FarQuarter` copied): xmin 2600000, ymin 1206320, xmax 2606340, ymax 1212660. It holds 25108 rows.
- Admission accepted both texts.
- S′, `area > 4980.356077036669`: 12494 rows delivered.
- FW, `"f64" > 1`: 17934 rows delivered.
- Both counts equal the independent expected counts from the generator's own functions, in the warm-up and in all 124 timed streams.

## 5. The figures (µs, nearest rank over 31; the 31 trials' 124 TRIAL lines are in r-15-run-1.log)
| File | Stream | Clock | p50 | p95 | min | max |
|---|---|---|---|---|---|---|
| S′ | first | first batch | 78955 | 91123 | 70344 | 98447 |
| S′ | first | drain | 110724 | 130884 | 99970 | 147131 |
| S′ | later | first batch | 68465 | 77835 | 63576 | 83612 |
| S′ | later | drain | 101130 | 124382 | 93285 | 124922 |
| FW | first | first batch | 117120 | 130413 | 111225 | 132222 |
| FW | first | drain | 171292 | 190421 | 159586 | 204003 |
| FW | later | first batch | 110145 | 119944 | 101421 | 120891 |
| FW | later | drain | 165032 | 183418 | 149410 | 187450 |

## 6. The trace separation
It can be made. The harness ran a second series of 31 trials with a trace on (a fresh trace per stream, so the main table ran with none). In it, 62 of 62 TRACED lines gave their span, there were no "cannot" lines, and no trace dropped a record.
- The span is `PRODUCER_STARTED` to `SQL_PREPARED`. "First batch less span" is that same stream's first batch minus its span.

| File | Quantity | p50 | p95 | min | max |
|---|---|---|---|---|---|
| S′ | first stream, span | 7681 | 9590 | 6055 | 9697 |
| S′ | first stream, first batch less span | 72570 | 82129 | 63440 | 86535 |
| S′ | later stream, span | 390 | 546 | 245 | 552 |
| FW | first stream, span | 8028 | 10985 | 6895 | 11582 |
| FW | first stream, first batch less span | 110551 | 130587 | 103889 | 130989 |
| FW | later stream, span | 934 | 1273 | 526 | 1351 |

- **Limit of the separation:** the span holds the setting, the check, the RESET and the prepare together (form §2.7). The check stamps no mark, so the check alone is not separated from the setting, the RESET and the prepare.
- By the form's §2.4, a later S′ stream makes no setting (the fact is known false), so its span is the prepare alone. A later FW stream makes the setting (the fact is true) and the prepare.
- The traced series has its own first-batch values, taken with the trace on.

## 7. The results entry (36 lines added at the end of kernel/RESULTS.md, nothing else changed)
```
(blank line)
## NaN containment, R6: the first stream's NaN check, measured (the tester, 2026-12-19)

What was measured: the engine's own stream (`Dataset::stream_with_cancel`), release build, build `fee324647226dbed50842f8eda3c240c824073bb` with the harness `engine/tests/nan_filter_cost.rs` (commit fafaca5d7047f30e4e41fb2ad69daab12edcb3fb), machine alone, the far-quarter area query with a float filter, on two files of 100,000 rows in 13 row groups (12 of 8,192 rows and one of 1,696). The harness is the form's R6 (`governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md`, section 6 and Amendment 1 item 3). **No docs/08 budget binds and no claim of cost or speed is made.** A 95th percentile of 31 trials is the 30th value in order: a coarse figure.

- **S' (no NaN):** the reference spec in `AttributeMode::MultiType`, 252,380,489 B, SHA-256 `0262f85700b84627bdbab49cdc97fb0d795e031fae4e8e3b06a554331f4deab4`. Filter `area > 4980.356077036669` (Float64 `area`): 0 NaN rows in 0 of 13 row groups; the query delivers 12,494 rows.
- **FW (holds NaN):** the same geometry spec in `AttributeMode::FilterWitness`, 151,684,966 B, SHA-256 `6510bba715d1d3e88098a6606878917a49789fc8dbb109d0d7c117e72fcae8c7`. Filter `"f64" > 1` (Float64 `f64`): 14,285 NaN rows in 13 of 13 row groups (1,170 or 1,171 in each of the first twelve, 242 in the last), counted by reading the column with the parquet crate; the query delivers 17,934 rows.
- **The area:** `ViewId::FarQuarter` of `kernel/tests/first_batch_factorial.rs` for the reference spec: xmin 2600000, ymin 1206320, xmax 2606340, ymax 1212660, which holds 25,108 rows. Each file's delivered rows equalled an independent count from the generator's own functions, in the warm-up and in every trial.
- **Trials:** each opens the file anew (untimed), admits the filter, runs a first stream (which pays the NaN check) and one later stream on the same open dataset; the clock runs from the stream call. One warm-up, not counted, then 31 trials, the two files taken in turn (the order alternates by trial). Microseconds, nearest rank over the 31 logged values.

| File | Stream | Clock | p50 | p95 | min | max |
|---|---|---|---|---|---|---|
| S' | first | first batch | 78955 | 91123 | 70344 | 98447 |
| S' | first | drain | 110724 | 130884 | 99970 | 147131 |
| S' | later | first batch | 68465 | 77835 | 63576 | 83612 |
| S' | later | drain | 101130 | 124382 | 93285 | 124922 |
| FW | first | first batch | 117120 | 130413 | 111225 | 132222 |
| FW | first | drain | 171292 | 190421 | 159586 | 204003 |
| FW | later | first batch | 110145 | 119944 | 101421 | 120891 |
| FW | later | drain | 165032 | 183418 | 149410 | 187450 |

- **The trace** (31 further trials with a trace on, so the table above ran with none; its first batches are its own): the span from `PRODUCER_STARTED` to `SQL_PREPARED` of a stream, in the same units. The form's section 2.7 says where the setting, the check and the RESET fall, in these words (verbatim from the form):

> For a stream in scope, the setting and the check fall between the producer's start and the statement's prepare, that is between the `PRODUCER_STARTED` and `SQL_PREPARED` marks, inside `SPAN_STATEMENT_PREPARE` (D-11); so does the RESET of §2.4 step 4.

| File | Quantity | p50 | p95 | min | max |
|---|---|---|---|---|---|
| S' | first stream, span | 7681 | 9590 | 6055 | 9697 |
| S' | first stream, first batch less span | 72570 | 82129 | 63440 | 86535 |
| S' | later stream, span | 390 | 546 | 245 | 552 |
| FW | first stream, span | 8028 | 10985 | 6895 | 11582 |
| FW | first stream, first batch less span | 110551 | 130587 | 103889 | 130989 |
| FW | later stream, span | 934 | 1273 | 526 | 1351 |

- **What the trace separates and what it does not:** a first stream's time apart from the span is the "first batch less span" rows. The span holds the setting, the check, the RESET and the prepare together; the check stamps no mark, so the check alone cannot be separated from them. For S' the first stream's span is the prepare plus setting, check and RESET, and a later stream's span is the prepare alone; for FW a later stream's span holds the setting and the prepare. No trace dropped a record and every trial gave its span.
- Not timed: the two `f32` columns (form, Amendment 1 item 3). The run's per-trial log is not committed.
```
The sentence in the quote was extracted by script from line 150 of the form. `grep -F` finds it exactly once in the entry and once in the form.

## 8. Each build and run
Common prefix (full at the head of each command): `CARGO_TARGET_DIR=D:/wt-targets/nan-build-1219 TMP=D:/wt-data/nan-r6-1219/tmp TEMP=D:/wt-data/nan-r6-1219/tmp CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 NAN_R6_FILES=D:/wt-data/nan-r6-1219/files`. The hold wrapper was exactly the brief's shape. The m- files carry no times, so the times below come from file modification times (UTC) and from the sha/status files I wrote.
- **Build 1** (hold -Minutes 90, r-09-build-1.log): `... timeout 5400 cargo test --locked --release -p spatial-engine --test nan_filter_cost --no-run`.
  - rc=0. Started about 17:27:00, ended 17:37:43. Cargo reported 10m 40s.
  - One warning, an unused import `Array`, which I removed.
- **Build 2** (hold 90, r-12-build-2.log): the same command. rc=0, 10.26 s, ended 17:38:19. The executable was nan_filter_cost-bcb213a64e6f9407.exe.
- **Write files** (hold -Minutes 30, r-13-write.log): `... timeout 1800 cargo test --locked --release -p spatial-engine --test nan_filter_cost -- --ignored --exact write_the_two_files --nocapture`. rc=0, the test ran 13.89 s, ended 17:38:45.
- **Timed run** (hold -What "NaN R6: timed series, machine alone", -Minutes 45, r-15-run-1.log): `... timeout 2700 cargo test --locked --release -p spatial-engine --test nan_filter_cost -- --ignored --exact the_timed_series --nocapture --test-threads=1`. rc=0, the test ran 43.88 s. The status reading before it was at 17:39:57, and the log's last write was at 17:40:49.
- No nonzero end occurred, so there are no last-30-lines to quote. The largest log is 20348 B, under 20 MB.

## 9. Commits
Both are signed with git's own Signed-off-by line, added by `commit -s`; I typed no such line.
- fafaca5d7047f30e4e41fb2ad69daab12edcb3fb: `test: engine: the NaN containment's cost harness, R6 (nan-rows-returned-by-a-greater-than-filter-on-a-float-column)`
- f83186d853a175509ce5e356f1cfe99f9e66c819: `docs: kernel: R6's figures for the NaN containment (nan-rows-returned-by-a-greater-than-filter-on-a-float-column)`
- `git diff --numstat fee324647226dbed50842f8eda3c240c824073bb...HEAD`, exit 0:
  - 295 additions, 0 deletions, engine/tests/nan_filter_cost.rs (ceiling 300 in the brief, 450 in the form).
  - 36 additions, 0 deletions, kernel/RESULTS.md (ceiling 60).
  - Exactly the two files.
- fmt check `cargo +1.100.0 fmt --all --manifest-path D:/wt/nan-build-1219/Cargo.toml -- --check`: exit 0, no output (r-19-fmt-check.txt).
- `node D:/wt/nan-build-1219/scripts/plan/verify-cites.mjs` (timeout 600000): exit 0. Its last line reads "verify:cites PASS — every rooted (in-tree) path:line reference across 6032 file(s) resolves. (310 loose reference(s) advised above.)". The log is 63583 B.
- The push was quiet. `ls-remote` shows refs/heads/cut/nan-rows-returned-by-a-greater-than-filter-on-a-float-column at f83186d853a175509ce5e356f1cfe99f9e66c819. Porcelain is empty.

## 10. Hold lines (no other project's name appeared in any)
- m-01, m-02, m-03 and m-04 each read: `MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)`, then `MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FFFF (cores 0-15)`.
- None has a waiting line, so every hold was granted at once.
- Status before the timed run (r-14, 17:39:57) and after it (r-17, 17:41:55), and at the end (r-26): "holds none / bookings none". Each of those reads ended at exit=124, with the output printed before the timeout.

## 11. Files I wrote
- Repository: engine/tests/nan_filter_cost.rs (new) and kernel/RESULTS.md (36 lines appended), both in D:/wt/nan-build-1219 and both committed.
- In D:/wt-data/nan-r6-1219: m-01-hold.txt to m-04-hold.txt; r-01-before.txt to r-26-status-end.txt (the logs, hash files, format checks, commit messages and entry drafts); files/sprime.parquet and files/fw.parquet; the tmp folder.
- Not written: any report file, since the report is this message. REPORT PATH state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-r6-tester-report.md was not created, per the Write-no-report-file rule.
- Left in place: the parquet files and the target.

## 12. My reading of the figures (a reading, not a claim)
- In this run, S′'s first stream took about 10 ms longer at the median than a later stream (first-batch p50 78955 against 68465 µs). FW's first stream took about 7 ms longer (117120 against 110145 µs).
- The traced span shows the setting, check, RESET and prepare cost about 7.3 ms more in S′'s first stream than a later stream's span (p50 7681 against 390 µs). In FW the first-stream span is about 7.1 ms above a later stream's (8028 against 934 µs).
- The first-stream p95 (91123 µs for S′) overlaps the later-stream maximum band only partly, and the first-batch figures of the two streams are a few ms apart on an 8-ms-scale effect, so a 31-trial p95 is a coarse figure.
- FW's first batch (about 117 ms) is roughly 1.5 times S′'s (about 79 ms), as expected for a statement that reads the whole file under the setting. This run does not show how much of that gap is the setting and how much is FW's different file shape (151.7 MB against 252.4 MB, 17934 against 12494 rows delivered).
- The drain is about 30 to 55 ms after the first batch in both files.

## 13. Departures from the brief or the form, and points read one way
1. Agent definition: it was read from D:/wt/nan-build-1219/.claude/agents/tester.md, because the brief puts the definition file off limits and says repository files are read in WT. The tester-high file in WT was not read.
2. Ceilings: the brief says 300 for the harness and the form's Amendment 2 item 15 says 450 (the form wins). The harness is 295, so both hold.
3. The harness has no SHA-256 code. File sizes and hashes came from `sha256sum` and `stat`; the size is also printed in the writer's log.
4. The NaN rows and row groups of FW were counted by reading the column with the parquet crate, not by a SQL query, so no optimizer statistics shortcut stands in the way (the form's §0 reading warns of one). It was the same reading for S′'s `area`.
5. Rustfmt was run on my own harness file with the writing form `rustfmt +1.100.0 --edition 2021 <file>` three times before any check. Early previews of the format check had shown diffs in that file only. The formal format check I ran later (exit 0) was not edited after a FAIL.
6. Trial shape: this is the brief's reading. The two files alternate in order by trial parity (even trials S′ then FW, odd trials FW then S′). Each trial opens the file anew, admits the filter untimed (so the pool already holds a connection when the stream runs), then runs a first stream and one later stream. The form reads the same way, to me.
7. The timed series ran with no trace on. The trace separation comes from a second series of 31 trials, its own first batches included, so its "first batch less span" is not a subtraction from the main table. This is my design choice.
8. The trace separation gives the span, which includes the prepare. The first stream's check alone is not separable.
9. Build 2 was a rebuild after the unused-import fix, a warning not an error. It stayed within the build count of four.
10. Order of step 7 and step 8: I ran the format check and the first commit before writing the entry, so I could cite the harness commit's hash in the entry. The numstat and verify-cites ran after the second commit, before the push, as the brief has them.
11. The machine.ps1 `status` calls ended at exit 124 under `timeout 60` all three times, although each printed "holds none / bookings none". I report that and did nothing about it.
12. The hold lines carry no times; times come from file modification times. The build 1 start time is about, from the call order.
13. The entry's heading date is 2026-12-19 and it names the harness commit hash. It states the build as fee324647226dbed50842f8eda3c240c824073bb plus the harness commit.
14. The K1 figures for the first stream go to the advisor, which is the custodian's job per the brief. I sent nothing to the advisor.

No call was refused.

---

*Custodian's filing note (2026-12-19): the tester's first hand-back for R6, whole as it arrived (29768 bytes, sha256 8ef7dd42f918401630728bb736281ffaf35f16b96186c5c4b2e24886d283b16b), but for one span: in the harness's licence header the copyright holder's name is withheld and marked in brackets, as ADV-2026-11-26-07 has it; the harness on the branch carries the repository's standard header unchanged. The tester a63380981919caa25, claude-sonnet-5-5 alone by the facts script, its calls from 2026-12-19T17:20:44Z to 2026-12-19T17:47:37Z; the main checkout appears only as the shell's working folder. The branch `cut/nan-rows-returned-by-a-greater-than-filter-on-a-float-column` on origin is at f83186d853a175509ce5e356f1cfe99f9e66c819 by git ls-remote at this filing. **The fault, the custodian's:** the custodian's records gate for ledger 1219zj ran through this report's timed series, so that series did not have the machine alone, against the human's machine rule of 2026-12-18 item 2. By ADV-2026-12-19-37 (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-37-r6s-timed-series-taken-again-with-the-machine-alone-amendment-6-the-first-series-not-r6.md`) item 1 and the form's Amendment 6, this series is not R6, its words machine alone are untrue of it, its figures stay on the record as taken and nothing rests on them; R6 is a second series. Two faults of the brief are in the report's own items 11 and 2 (the machine status under too short a time limit; a harness ceiling lower than the form's); by ADV-2026-12-19-37 item 7 the tester's three departures (its items 1, 5 and 4) go to the build reviewer as findings.*
