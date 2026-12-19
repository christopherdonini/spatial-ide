**A consult, not gate evidence:** The tester's cost run that ADV-2026-12-19-14 item 2 orders (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-14-the-nan-containments-deciding-probe-the-setting-stands-what-the-cost-run-measures-item-90s-case.md`), on the files that ADV-2026-12-19-15 places (`state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-15-the-nan-containments-cost-run-which-file-each-measurement-runs-on.md`), on node `nan-rows-returned-by-a-greater-than-filter-on-a-float-column`: the setting disabled_optimizers, both names and statistics_propagation alone, against no setting, timed to the first Arrow batch on statements composed as the engine's build_sql composes them, over the file S and the file S prime of thirteen row groups each; in the worktree D:/wt/nanprobe-c9f2e354 at c9f2e3544fbc501473f7590e623cbde5ff2d41b1, uncommitted. Its figures stay in this report until the form (ADV-2026-12-19-14 item 2).

*Custodian's filing note (2026-12-19): the tester's hand-back, whole, as it arrived (42196 bytes, sha256 2b360871665af400247ce8685e944c8a41df57c01a4e3b9038c3091ff5dfec38); the name in its test file's copyright line is masked here as <user>; nothing else is changed. claude-sonnet-5-5 alone by the facts script, over both starts; its calls on the main checkout by working folder only. I read its run log `D:/wt-data/nancost-1219/c-07-run.log` for its figure lines and its end (83686 bytes, 279 trial lines, one test passed, rc=0): each of its nine figure lines is a row of the table here; the test file's size and sha256 are the report's. Its first start stopped at step 1 on the status check's exit 124, a fault of the brief's; nothing being committed, I resumed the same agent under ADV-2026-12-18-19 item 4 with a status script the report gives whole (the stop: `state/consults/2026-12-19-nan-containment-cost-run-tester-report-first-start-stopped.md`). Nothing in it is a ruling.*

NAN COST RUN at c9f2e354: S equal yes; groups S 13, S′ 13; rows equal across ways yes; p50/p95 in µs: A 90437/109352, B 130342/157358, C 128841/162596, D 90578/109835, E 122222/149646, F 87059/105846, D′ 92288/110997, E′ 121472/150476, F′ 89534/107897; row groups shown no; setting empty after reset yes

I am Claude Sonnet 5.5 (tester). I used no model override and no context handoff.

THE STOP AT STEP 1 (one line)
The first attempt stopped at step 1 because the `machine.ps1 status` check ended rc=124 after printing its lines. The custodian resumed the run under ADV-2026-12-18-19 item 4 and ruled that rc 124 after those lines is the script's known behaviour. This run is the resumed one: steps 2 to 6 were done once each, with no retry of any build or run.

STEP 1 OUTPUT
This is c-01-before.txt, unchanged and byte-copied. Its rc=124 line is the one that stopped the first attempt.
```
## HEAD
c9f2e3544fbc501473f7590e623cbde5ff2d41b1
rc=0
## porcelain
?? engine/tests/nan_disabled_optimizers_probe.rs
?? engine/tests/nan_row_group_statistics_probe.rs
rc=0
## fetch
rc=0
## diff stat
rc=0
## origin/main
60a1467506ade2ae4db591937786c641e9f846b5
rc=0
## copy S
rc=0
## size
151629665
rc=0
## sha256
fe61e704fcc01d40b0e453d81a4987fc23862dcc38d62bd1f9635d124433ac7a *D:/wt-data/nancost-1219/files/parcels-145mb.parquet
rc=0
## machine status
holds none
bookings none
rc=124
## floor
/c above floor
/d above floor
rc=0
```
- The diff stat printed nothing, so WT carries main's engine. origin/main is 60a1467506ade2ae4db591937786c641e9f846b5.

THE c-02 STATUS SCRIPT (D:/wt-data/nancost-1219/c-02-status.sh), whole
```
#!/bin/bash
# status check: passes when output has a line beginning "holds " and one beginning "bookings ", rc 0 or 124
out=$(timeout 60 powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 status 2>&1)
rc=$?
echo "$out"
echo "rc=$rc"
h=$(echo "$out" | grep -c '^holds ')
b=$(echo "$out" | grep -c '^bookings ')
if { [ "$rc" -eq 0 ] || [ "$rc" -eq 124 ]; } && [ "$h" -ge 1 ] && [ "$b" -ge 1 ]; then
  echo STATUS-OK
else
  echo STATUS-FAIL
fi
```
It ran three times. All three outputs were identical:
```
holds none
bookings none
rc=124
STATUS-OK
```
- c-03-status-step1.txt: step 1 re-check, 2026-12-19T06:09Z approx.
- c-06-status-before-run.txt: before the timed run, ending 06:14:35Z.
- c-08-status-after-run.txt: after the timed run, ending 06:17:02Z.

THE TEST FILE, final
D:/wt/nanprobe-c9f2e354/engine/tests/nan_cost_run.rs, 22956 bytes, sha256 1f5f88cf0e8fbe85f0b642e741c1b2a4e51edaf6f81c1072e855782cae3ef70e. The file was never changed after its first build.
```rust
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 <user> and the Spatial IDE contributors

//! THROWAWAY COST RUN (untracked; measures and records, asserts nothing about the numbers).
//!
//! Question: what does `SET disabled_optimizers = 'filter_pushdown,statistics_propagation'` on a
//! statement's own connection cost, timed to the first Arrow batch, on statements composed as the
//! engine composes them (far-quarter area, index use off, unordered, no attributes), on two files
//! of 13 row groups: S (the reference file) and S' (S's spec with `AttributeMode::MultiType`).
//!
//! The files folder comes from the environment variable NANCOST_FILES.
//! Two ignored tests: `write_s_prime` (writes S' when absent) and `the_nan_cost_run`.

use std::io::Read;
use std::path::{Path, PathBuf};
use std::time::Instant;

use duckdb::{params, Connection, ToSql};
use parquet::file::reader::{FileReader, SerializedFileReader};
use sha2::{Digest, Sha256};

use spatial_engine::fixture::{
    configured_connection, write_geoparquet_cancellable, AttributeMode, FixtureSpec, LicenseMode,
};
use spatial_engine::{AdmittedPredicate, Bbox, CancelToken, Dataset, ViewportQuery, ID_COLUMN};

// ---- spec_s() of kernel/tests/first_batch_factorial.rs, fields as they are ----------------------

const FEATURES: usize = 100_000;
const AVG_VERTICES: usize = 100;
const HOLE_EVERY: usize = 7;
const SEED: u64 = 0x5EED_2056_0000_0007;
const CHUNK: usize = 8_192;
const ROW_GROUP_ROWS: usize = 8_192;
const CELL_M: f64 = 40.0;
const E_LO: f64 = 2_600_000.0;
const N_LO: f64 = 1_200_000.0;

const S_SHA: &str = "fe61e704fcc01d40b0e453d81a4987fc23862dcc38d62bd1f9635d124433ac7a";
const S_BYTES: u64 = 151_629_665;

const SET_BOTH: &str = "SET disabled_optimizers = 'filter_pushdown,statistics_propagation'";
const SET_STATS: &str = "SET disabled_optimizers = 'statistics_propagation'";
const RESET: &str = "RESET disabled_optimizers";

const TRIALS: usize = 31;

fn spec_s_prime() -> FixtureSpec {
    FixtureSpec {
        features: FEATURES,
        avg_vertices: AVG_VERTICES,
        hole_every: HOLE_EVERY,
        seed: SEED,
        chunk: CHUNK,
        row_group_rows: ROW_GROUP_ROWS,
        license: LicenseMode::DeclaredBySource,
        attributes: AttributeMode::MultiType,
        ..Default::default()
    }
}

fn files_dir() -> PathBuf {
    PathBuf::from(std::env::var("NANCOST_FILES").expect("NANCOST_FILES must name the folder"))
}
fn s_path() -> PathBuf {
    files_dir().join("parcels-145mb.parquet")
}
fn sp_path() -> PathBuf {
    files_dir().join("parcels-s-prime.parquet")
}

fn sha256_file(path: &Path) -> String {
    let mut f = std::fs::File::open(path).expect("open for hashing");
    let mut h = Sha256::new();
    let mut buf = vec![0u8; 1 << 20];
    loop {
        let n = f.read(&mut buf).expect("read for hashing");
        if n == 0 {
            break;
        }
        h.update(&buf[..n]);
    }
    h.finalize().iter().map(|b| format!("{b:02x}")).collect()
}

/// Prints path, size, sha256, row groups and their rows. Returns (size, sha, rows per group).
fn describe(tag: &str, path: &Path) -> (u64, String, Vec<i64>) {
    let size = std::fs::metadata(path).unwrap().len();
    let sha = sha256_file(path);
    let reader = SerializedFileReader::new(std::fs::File::open(path).unwrap()).unwrap();
    let md = reader.metadata();
    let rows: Vec<i64> = md.row_groups().iter().map(|g| g.num_rows()).collect();
    let total: i64 = rows.iter().sum();
    println!("FILE {tag} path={} size={size} sha256={sha}", path.display());
    println!(
        "FILE {tag} row_groups={} total_rows={total} rows_per_group={:?}",
        rows.len(),
        rows
    );
    (size, sha, rows)
}

fn quote_ident(s: &str) -> String {
    format!("\"{}\"", s.replace('"', "\"\""))
}

fn sql_path(p: &Path) -> String {
    p.to_string_lossy().replace('\\', "/")
}

// ---- the area: ViewId::FarQuarter's arithmetic, copied -------------------------------------------

fn edge(cols: f64, divisor: usize) -> f64 {
    ((cols as usize / divisor) as f64) * CELL_M + CELL_M / 2.0
}

fn far_quarter(cols: f64) -> Bbox {
    let top = N_LO + (cols - 1.0) * CELL_M + CELL_M / 2.0;
    Bbox {
        xmin: E_LO,
        ymin: top - edge(cols, 2),
        xmax: E_LO + edge(cols, 2),
        ymax: top,
    }
}

// ---- the engine's statement (build_sql, ScanOnly arm, IndexUse::Off, Unordered, no attributes) ---

fn engine_sql(ds: &Dataset, filter: Option<&str>) -> String {
    let c = ds.covering().expect("the file has a covering");
    let source_column = quote_ident(ds.identity().source().source_column());
    let id = quote_ident(ID_COLUMN);
    let geom = quote_ident(ds.geometry_column());
    let mut sql = format!(
        "SELECT {source_column} AS {id}, {geom} FROM read_parquet(?, hive_partitioning = 0)"
    );
    sql.push_str(" WHERE ");
    if let Some(f) = filter {
        sql.push_str(&format!("({f}) AND "));
    }
    sql.push_str(&format!(
        "{xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?",
        xmin = c.xmin.to_sql(),
        xmax = c.xmax.to_sql(),
        ymin = c.ymin.to_sql(),
        ymax = c.ymax.to_sql(),
    ));
    sql
}

fn engine_drain_rows(ds: &Dataset, q: &ViewportQuery) -> Result<u64, String> {
    let mut stream = ds
        .stream_with_cancel(q, CancelToken::new())
        .map_err(|e| format!("stream refused: {e}"))?;
    let mut rows = 0u64;
    let mut buf = Vec::new();
    while let Some(info) = stream.next_into(&mut buf) {
        match info {
            Ok(i) => rows += i.rows as u64,
            Err(e) => return Err(format!("terminal error: {e}")),
        }
        buf.clear();
    }
    Ok(rows)
}

// ---- configurations ---------------------------------------------------------------------------

#[derive(Clone, Copy, PartialEq)]
enum Clock {
    /// No setting.
    Plain,
    /// SET before the clock starts, RESET after the drain (outside the clock).
    SetOutside,
    /// SET inside the clock (first thing), RESET after the drain, timed separately and added.
    SetInside,
}

struct Cfg {
    name: &'static str,
    /// 0 = S, 1 = S'.
    file: usize,
    filter: bool,
    set: Option<&'static str>,
    clock: Clock,
}

fn cfgs() -> Vec<Cfg> {
    vec![
        Cfg { name: "A", file: 1, filter: true, set: None, clock: Clock::Plain },
        Cfg { name: "B", file: 1, filter: true, set: Some(SET_BOTH), clock: Clock::SetOutside },
        Cfg { name: "C", file: 1, filter: true, set: Some(SET_BOTH), clock: Clock::SetInside },
        Cfg { name: "D", file: 0, filter: false, set: None, clock: Clock::Plain },
        Cfg { name: "E", file: 0, filter: false, set: Some(SET_BOTH), clock: Clock::SetOutside },
        Cfg { name: "F", file: 0, filter: false, set: Some(SET_STATS), clock: Clock::SetOutside },
        Cfg { name: "D'", file: 1, filter: false, set: None, clock: Clock::Plain },
        Cfg { name: "E'", file: 1, filter: false, set: Some(SET_BOTH), clock: Clock::SetOutside },
        Cfg { name: "F'", file: 1, filter: false, set: Some(SET_STATS), clock: Clock::SetOutside },
    ]
}

fn clock_text(c: Clock) -> &'static str {
    match c {
        Clock::Plain => "no setting",
        Clock::SetOutside => "SET before the clock, RESET after the drain",
        Clock::SetInside => "SET and RESET inside the clock",
    }
}

struct Trial {
    micros: u128,
    rows: u64,
    empty_chunks: u64,
    got_rows: bool,
    setting_after: Option<String>,
}

fn current_setting(conn: &Connection) -> String {
    conn.query_row("SELECT current_setting('disabled_optimizers')", params![], |r| {
        r.get::<_, String>(0)
    })
    .unwrap_or_else(|e| format!("<query FAILED: {e}>"))
}

fn run_trial(cfg: &Cfg, sql: &str, path: &str, b: &Bbox) -> Trial {
    // A fresh connection, opened before the clock starts.
    let conn = configured_connection().expect("connection");
    if cfg.clock == Clock::SetOutside {
        conn.execute_batch(cfg.set.unwrap()).expect("SET");
    }
    let path = path.to_string();
    let (xmax, xmin, ymax, ymin) = (b.xmax, b.xmin, b.ymax, b.ymin);
    let mut rows = 0u64;
    let mut empty_chunks = 0u64;
    let mut got_first = false;
    let mut first_micros: u128 = 0;
    let t0 = Instant::now();
    if cfg.clock == Clock::SetInside {
        conn.execute_batch(cfg.set.unwrap()).expect("SET");
    }
    {
        let mut stmt = conn.prepare(sql).expect("prepare");
        let ps: Vec<&dyn ToSql> = vec![&path, &xmax, &xmin, &ymax, &ymin];
        let mut arrow = stmt.stream_arrow(ps.as_slice()).expect("stream_arrow");
        loop {
            match arrow.next() {
                Some(chunk) => {
                    let n = chunk.num_rows();
                    if !got_first {
                        if n > 0 {
                            first_micros = t0.elapsed().as_micros();
                            got_first = true;
                        } else {
                            empty_chunks += 1;
                        }
                    }
                    rows += n as u64;
                }
                None => break,
            }
        }
        if !got_first {
            first_micros = t0.elapsed().as_micros();
        }
    }
    // The stream and statement are dropped here (the drain is untimed).
    let mut micros = first_micros;
    let mut setting_after = None;
    match cfg.clock {
        Clock::Plain => {}
        Clock::SetOutside => {
            conn.execute_batch(RESET).expect("RESET");
            setting_after = Some(current_setting(&conn));
        }
        Clock::SetInside => {
            let t1 = Instant::now();
            conn.execute_batch(RESET).expect("RESET");
            micros += t1.elapsed().as_micros();
            setting_after = Some(current_setting(&conn));
        }
    }
    Trial { micros, rows, empty_chunks, got_rows: got_first, setting_after }
}

// ---- plan text (measurement 3) ----------------------------------------------------------------

fn explain_analyze(conn: &Connection, sql: &str, path: &str, b: &Bbox) -> Result<String, String> {
    let text = format!("EXPLAIN ANALYZE {sql}");
    let mut stmt = conn.prepare(&text).map_err(|e| e.to_string())?;
    let path = path.to_string();
    let (xmax, xmin, ymax, ymin) = (b.xmax, b.xmin, b.ymax, b.ymin);
    let ps: Vec<&dyn ToSql> = vec![&path, &xmax, &xmin, &ymax, &ymin];
    let rows = stmt
        .query_map(ps.as_slice(), |r| {
            let k: String = r.get(0)?;
            let v: String = r.get(1)?;
            Ok((k, v))
        })
        .map_err(|e| e.to_string())?;
    let mut out = String::new();
    for r in rows {
        let (k, v) = r.map_err(|e| e.to_string())?;
        out.push_str(&format!("[{k}]\n{v}\n"));
    }
    Ok(out)
}

const SCAN_KEYS: [&str; 4] = ["READ_PARQUET", "PARQUET_SCAN", "TABLE_SCAN", "SEQ_SCAN"];

/// The lines of the box whose header names a scan, trimmed of border characters.
fn scan_box(text: &str) -> Option<Vec<String>> {
    let lines: Vec<Vec<char>> = text.lines().map(|l| l.chars().collect()).collect();
    for (i, l) in lines.iter().enumerate() {
        let s: String = l.iter().collect();
        for key in SCAN_KEYS {
            if let Some(b) = s.find(key) {
                let ci = s[..b].chars().count();
                let klen = key.chars().count();
                let mut lo = 0usize;
                for k in (0..ci.min(l.len())).rev() {
                    if l[k] == '│' {
                        lo = k;
                        break;
                    }
                }
                let mut hi = l.len();
                for k in (ci + klen)..l.len() {
                    if l[k] == '│' {
                        hi = k;
                        break;
                    }
                }
                let mut out = vec![];
                for (j, row) in lines.iter().enumerate().skip(i) {
                    let a = lo.min(row.len());
                    let z = (hi + 1).min(row.len());
                    let seg: String = row[a..z].iter().collect();
                    if j > i && seg.contains('└') {
                        break;
                    }
                    out.push(seg.trim_matches(|c: char| c == '│' || c == ' ').to_string());
                }
                return Some(out);
            }
        }
    }
    None
}

fn print_plan(tag: &str, text: &str) {
    println!("PLAN-BEGIN {tag}");
    print!("{text}");
    println!("PLAN-END {tag}");
    match scan_box(text) {
        Some(lines) => {
            for l in &lines {
                println!("SCAN-LINE {tag} | {l}");
            }
        }
        None => println!("SCAN-LINE {tag} | no scan operator found"),
    }
    let mut named = 0;
    for l in text.lines() {
        let low = l.to_lowercase();
        if low.contains("row group") || low.contains("row_group") || low.contains("rowgroup") {
            println!("ROWGROUP-LINE {tag} | {}", l.trim_matches(|c: char| c == '│' || c == ' '));
            named += 1;
        }
    }
    if named == 0 {
        println!("ROWGROUP-LINE {tag} | not shown");
    }
}

// ---- figures ----------------------------------------------------------------------------------

/// Nearest rank: the value at rank ceil(p/100 * n), 1-based. `sorted` is ascending.
fn nearest_rank(sorted: &[u128], pct: usize) -> u128 {
    let n = sorted.len();
    let rank = (pct * n + 99) / 100;
    sorted[rank.max(1) - 1]
}

// ---- the tests --------------------------------------------------------------------------------

#[test]
#[ignore = "writes S' once; run explicitly with --release"]
fn write_s_prime() {
    let p = sp_path();
    if p.exists() {
        println!("S' already present at {}", p.display());
    } else {
        std::fs::create_dir_all(files_dir()).unwrap();
        let facts = write_geoparquet_cancellable(&p, &spec_s_prime(), &CancelToken::new(), None)
            .expect("write S'");
        println!("wrote S': {} features, {} bytes", facts.features, facts.bytes);
    }
    let (_, _, rows) = describe("S'", &p);
    println!("S' row groups = {}", rows.len());
}

#[test]
#[ignore = "timed series; run explicitly with --release, alone on the machine"]
fn the_nan_cost_run() {
    // ---- the files --------------------------------------------------------------------------
    let (s_size, s_sha, s_groups) = describe("S", &s_path());
    let (_sp_size, _sp_sha, sp_groups) = describe("S'", &sp_path());
    println!(
        "S equal to the reference: size {} sha {}",
        if s_size == S_BYTES { "yes" } else { "no" },
        if s_sha == S_SHA { "yes" } else { "no" }
    );
    if s_groups.len() != 13 || sp_groups.len() != 13 {
        panic!(
            "STOP: not 13 row groups: S {} S' {}",
            s_groups.len(),
            sp_groups.len()
        );
    }

    // ---- the area ---------------------------------------------------------------------------
    let cols = (FEATURES as f64).sqrt().ceil();
    let area = far_quarter(cols);
    println!(
        "AREA far-quarter cols={cols} edge(cols,2)={} xmin={:?} ymin={:?} xmax={:?} ymax={:?}",
        edge(cols, 2),
        area.xmin,
        area.ymin,
        area.xmax,
        area.ymax
    );

    // ---- the median, once, untimed ----------------------------------------------------------
    let median: f64 = {
        let conn = configured_connection().unwrap();
        conn.query_row(
            &format!(
                "SELECT median(\"area\") FROM read_parquet('{}', hive_partitioning = 0)",
                sql_path(&sp_path()).replace('\'', "''")
            ),
            params![],
            |r| r.get::<_, f64>(0),
        )
        .expect("median query")
    };
    let filter_text = format!("area > {median:?}");
    println!("S' median(area) = {median:?}; the filter's text = `{filter_text}`");

    // ---- datasets, the statements ----------------------------------------------------------
    let ds_s = Dataset::open(s_path()).expect("open S");
    let ds_sp = Dataset::open(sp_path()).expect("open S'");
    let admitted = AdmittedPredicate::admit(filter_text.clone(), &ds_sp).expect("admit the filter");
    println!("admitted predicate text = `{}`", admitted.sql_text());
    let sql_s = engine_sql(&ds_s, None);
    let sql_sp = engine_sql(&ds_sp, None);
    let sql_sp_f = engine_sql(&ds_sp, Some(admitted.sql_text()));
    println!("STATEMENT (S, no filter; D E F): {sql_s}");
    println!("STATEMENT (S', no filter; D' E' F'): {sql_sp}");
    println!("STATEMENT (S', filter; A B C): {sql_sp_f}");
    println!(
        "BOUND PARAMETERS, in order (path, view.xmax, view.xmin, view.ymax, view.ymin) -- bound as the engine binds them, not put in as literals: path S = {} ; path S' = {} ; {:?}, {:?}, {:?}, {:?}",
        sql_path(&s_path()),
        sql_path(&sp_path()),
        area.xmax,
        area.xmin,
        area.ymax,
        area.ymin
    );
    println!("SET texts: `{SET_BOTH}` | `{SET_STATS}` | RESET text: `{RESET}`");

    let cfg = cfgs();
    let sql_for = |c: &Cfg| -> String {
        match (c.file, c.filter) {
            (0, _) => sql_s.clone(),
            (_, true) => sql_sp_f.clone(),
            (_, false) => sql_sp.clone(),
        }
    };
    let path_for = |c: &Cfg| -> String {
        if c.file == 0 {
            sql_path(&s_path())
        } else {
            sql_path(&sp_path())
        }
    };
    let file_name = |c: &Cfg| if c.file == 0 { "S" } else { "S'" };

    // ---- the engine's own stream, untimed ---------------------------------------------------
    let crs_s = ds_s.crs().identifier().to_string();
    let crs_sp = ds_sp.crs().identifier().to_string();
    let eng_s = engine_drain_rows(&ds_s, &ViewportQuery::viewport(area, crs_s));
    let eng_sp = engine_drain_rows(&ds_sp, &ViewportQuery::viewport(area, crs_sp.clone()));
    let eng_spf = engine_drain_rows(
        &ds_sp,
        &ViewportQuery::viewport(area, crs_sp).with_filter(admitted.clone()),
    );
    println!("ENGINE STREAM rows: S area no filter = {eng_s:?}; S' area no filter = {eng_sp:?}; S' area + filter = {eng_spf:?}");

    // ---- measurement 3: EXPLAIN ANALYZE once per configuration, untimed ---------------------
    for c in &cfg {
        let tag = format!("{} ({}, {})", c.name, file_name(c), clock_text(c.clock));
        let conn = configured_connection().unwrap();
        if let Some(s) = c.set {
            conn.execute_batch(s).expect("SET");
        }
        match explain_analyze(&conn, &sql_for(c), &path_for(c), &area) {
            Ok(t) => print_plan(&tag, &t),
            Err(e) => println!("PLAN {tag} EXPLAIN ANALYZE FAILED: {e}"),
        }
        if c.set.is_some() {
            conn.execute_batch(RESET).expect("RESET");
            println!("CURRENT_SETTING after reset (explain) {}: {:?}", c.name, current_setting(&conn));
        }
    }

    // ---- warm-up: one trial of each configuration, not counted ------------------------------
    let mut warm_rows: Vec<u64> = vec![];
    for c in &cfg {
        let t = run_trial(c, &sql_for(c), &path_for(c), &area);
        println!(
            "WARMUP cfg={} file={} micros={} rows={} empty_chunks={} got_rows={} setting_after={:?}",
            c.name,
            file_name(c),
            t.micros,
            t.rows,
            t.empty_chunks,
            t.got_rows,
            t.setting_after
        );
        warm_rows.push(t.rows);
    }
    // The engine check: does the engine's row count equal my statement's without the setting?
    let mine = |name: &str| warm_rows[cfg.iter().position(|c| c.name == name).unwrap()];
    println!(
        "ENGINE CHECK: S area no filter engine={:?} mine(D)={} equal={}",
        eng_s,
        mine("D"),
        eng_s == Ok(mine("D"))
    );
    println!(
        "ENGINE CHECK: S' area no filter engine={:?} mine(D')={} equal={}",
        eng_sp,
        mine("D'"),
        eng_sp == Ok(mine("D'"))
    );
    println!(
        "ENGINE CHECK: S' area + filter engine={:?} mine(A)={} equal={}",
        eng_spf,
        mine("A"),
        eng_spf == Ok(mine("A"))
    );

    // ---- the series: 31 trials, each a rotation of the nine configurations ------------------
    let n = cfg.len();
    let mut micros: Vec<Vec<u128>> = vec![vec![]; n];
    let mut rows: Vec<Vec<u64>> = vec![vec![]; n];
    let mut settings_after: Vec<String> = vec![];
    for t in 0..TRIALS {
        for pos in 0..n {
            let ci = (t + pos) % n;
            let c = &cfg[ci];
            let r = run_trial(c, &sql_for(c), &path_for(c), &area);
            println!(
                "TRIAL n={} pos={} cfg={} file={} micros={} rows={} empty_chunks={} got_rows={} setting_after={:?}",
                t + 1,
                pos + 1,
                c.name,
                file_name(c),
                r.micros,
                r.rows,
                r.empty_chunks,
                r.got_rows,
                r.setting_after
            );
            micros[ci].push(r.micros);
            rows[ci].push(r.rows);
            if let Some(s) = r.setting_after {
                settings_after.push(s);
            }
        }
    }

    // ---- figures, computed from the logged values -------------------------------------------
    println!("FIGURES (microseconds; nearest rank over {TRIALS}; p95 is the 30th value in order)");
    for (ci, c) in cfg.iter().enumerate() {
        let mut v = micros[ci].clone();
        v.sort();
        let mut distinct = rows[ci].clone();
        distinct.sort();
        distinct.dedup();
        println!(
            "FIGURE cfg={} file={} setting={} clock={} n={} rows={:?} p50={} p95={} min={} max={}",
            c.name,
            file_name(c),
            match c.set {
                None => "none",
                Some(s) if s == SET_BOTH => "both",
                Some(_) => "statistics_propagation",
            },
            clock_text(c.clock),
            v.len(),
            distinct,
            nearest_rank(&v, 50),
            nearest_rank(&v, 95),
            v[0],
            v[v.len() - 1]
        );
    }
    let all_rows = |names: &[&str]| -> Vec<u64> {
        let mut out: Vec<u64> = vec![];
        for nm in names {
            let ci = cfg.iter().position(|c| c.name == *nm).unwrap();
            out.extend(rows[ci].iter().copied());
        }
        out.sort();
        out.dedup();
        out
    };
    for g in [vec!["A", "B", "C"], vec!["D", "E", "F"], vec!["D'", "E'", "F'"]] {
        let d = all_rows(&g);
        println!("ROWS-EQUAL group={:?} distinct_counts={:?} equal={}", g, d, d.len() == 1);
    }
    let non_empty: Vec<&String> = settings_after.iter().filter(|s| !s.is_empty()).collect();
    println!(
        "CURRENT_SETTING after reset, timed trials: readings={} non_empty={} values={:?}",
        settings_after.len(),
        non_empty.len(),
        non_empty
    );
    println!("DONE");
}
```

S AND S′
- **S**
  - Path: D:/wt-data/nancost-1219/files/parcels-145mb.parquet.
  - Size: 151629665 bytes. sha256: fe61e704fcc01d40b0e453d81a4987fc23862dcc38d62bd1f9635d124433ac7a. Both equal the reference (log line "S equal to the reference: size yes sha yes").
  - Row groups: 13, with rows [8192 x12, 1696]. Total 100000.
- **S′**
  - Path: D:/wt-data/nancost-1219/files/parcels-s-prime.parquet.
  - Size: 252380489 bytes. sha256: 0262f85700b84627bdbab49cdc97fb0d795e031fae4e8e3b06a554331f4deab4.
  - Row groups: 13, with rows [8192 x12, 1696]. Total 100000.
  - Written by `write_geoparquet_cancellable` with spec_s's fields and `attributes: AttributeMode::MultiType`.
- S′ median(area), by DuckDB `median("area")`, untimed, printed verbatim: `4980.356077036669`. The filter's text is `area > 4980.356077036669`, and the engine's admission kept it as `area > 4980.356077036669`.

THE AREA AND THE STATEMENTS
All of this is byte-copied from c-07-run.log.
- The area (far quarter, cols=317, edge(cols,2)=6340): xmin=2600000.0, ymin=1206320.0, xmax=2606340.0, ymax=1212660.0.
- Statement for S, no filter (D, E, F):
```
SELECT "id" AS "id", "geometry" FROM read_parquet(?, hive_partitioning = 0) WHERE "bbox"."xmin" <= ? AND "bbox"."xmax" >= ? AND "bbox"."ymin" <= ? AND "bbox"."ymax" >= ?
```
- Statement for S′, no filter (D′, E′, F′) is character for character the same text.
- Statement for S′ with the filter (A, B, C):
```
SELECT "id" AS "id", "geometry" FROM read_parquet(?, hive_partitioning = 0) WHERE (area > 4980.356077036669) AND "bbox"."xmin" <= ? AND "bbox"."xmax" >= ? AND "bbox"."ymin" <= ? AND "bbox"."ymax" >= ?
```
- Bound parameters, in order, verbatim:
  - the path is D:/wt-data/nancost-1219/files/parcels-145mb.parquet for S and D:/wt-data/nancost-1219/files/parcels-s-prime.parquet for S′;
  - then 2606340.0, 2600000.0, 1212660.0, 1206320.0 (view.xmax, view.xmin, view.ymax, view.ymin).
- Path and area numbers are bound as parameters the way the engine binds them. They are not put in as literals, which the brief allowed.
- SET texts, verbatim: `SET disabled_optimizers = 'filter_pushdown,statistics_propagation'` and `SET disabled_optimizers = 'statistics_propagation'`. RESET text: `RESET disabled_optimizers`.

ENGINE CHECKS
These drained each file's area query once through the engine's own stream, untimed, and compared with my statement's row count without the setting (the warm-up trial of D, D′ and A).

| Query | Engine rows | Mine | Equal |
|---|---|---|---|
| S, area, no filter | 25108 | 25108 | yes |
| S′, area, no filter | 25108 | 25108 | yes |
| S′, area + filter | 12494 | 12494 | yes |

TABLE
Microseconds, from the FIGURE lines the test computed from its logged values (c-07-run.log). n=31 each. Clock for B, E, F, E′ and F′: SET before the clock, RESET after the drain, outside the clock.

| Cfg | File | Setting | Clock | Rows | p50 | p95 | min | max |
|---|---|---|---|---|---|---|---|---|
| A | S′ + filter | none | no setting | 12494 | 90437 | 109352 | 69552 | 117171 |
| B | S′ + filter | both | outside | 12494 | 130342 | 157358 | 111954 | 163749 |
| C | S′ + filter | both | SET and RESET inside | 12494 | 128841 | 162596 | 113694 | 168488 |
| D | S | none | no setting | 25108 | 90578 | 109835 | 64606 | 119086 |
| E | S | both | outside | 25108 | 122222 | 149646 | 102710 | 154973 |
| F | S | statistics_propagation | outside | 25108 | 87059 | 105846 | 71515 | 109180 |
| D′ | S′ | none | no setting | 25108 | 92288 | 110997 | 68911 | 132258 |
| E′ | S′ | both | outside | 25108 | 121472 | 150476 | 104555 | 153636 |
| F′ | S′ | statistics_propagation | outside | 25108 | 89534 | 107897 | 64903 | 113040 |

A 95th percentile of 31 trials is a coarse figure: it is the 30th value in order, and one trial from the maximum.

How the C clock was ordered: the clock starts, SET, prepare, bind and execute, then the first Arrow chunk with rows. At that point the first-batch time is stamped. The rest drains untimed and the stream and statement are dropped. Then RESET is timed on its own. C's figure is the stamp plus the RESET's duration. This is how "after the RESET that follows the drain" was read: the drain itself is not in C's figure.
Every trial's first chunk carried rows (empty_chunks 0, got_rows true in the warm-ups and series lines I checked in the log's figures; the per-trial lines hold the counts).

MEASUREMENT 3, per configuration
All 9 plans ran from one EXPLAIN ANALYZE each, untimed, with the statement bound as in the trials. The scan box lines are verbatim from the log's SCAN-LINE lines, shown here without the blank lines inside the box. Every config's ROWGROUP-LINE was `not shown`. Row groups read: **not shown**.

A (S′, no setting):
```
TABLE_SCAN | ──────────────────── | Function: | READ_PARQUET | Projections: | id | geometry | Filters: | area>4980.356077036669 | bbox.xmin<=2606340.0 AND | bbox.xmax>=2600000.0 AND | bbox.ymin<=1212660.0 AND | bbox.ymax>=1206320.0 | Total Files Read: 1 | Filename(s): | D:/wt-data/nancost-1219 | /files/parcels-s-prime | .parquet | 12,494 rows | 0.60s
```
B and C (S′, both names; both plans carry the same scan lines except the last time line, B 1.56s and C 1.52s):
```
TABLE_SCAN | ──────────────────── | Function: | READ_PARQUET | Projections: | area | bbox.xmin | bbox.xmax | bbox.ymin | bbox.ymax | id | geometry | Total Files Read: 1 | Filename(s): | D:/wt-data/nancost-1219 | /files/parcels-s-prime | .parquet | 100,000 rows | 1.56s
```
D (S, no setting):
```
TABLE_SCAN | ──────────────────── | Function: | READ_PARQUET | Projections: | id | geometry | Filters: | bbox.xmin<=2606340.0 AND | bbox.xmax>=2600000.0 AND | bbox.ymin<=1212660.0 AND | bbox.ymax>=1206320.0 | Total Files Read: 1 | Filename(s): | D:/wt-data/nancost-1219 | /files/parcels-145mb | .parquet | 25,108 rows | 0.64s
```
E (S, both):
```
TABLE_SCAN | ──────────────────── | Function: | READ_PARQUET | Projections: | bbox.xmin | bbox.xmax | bbox.ymin | bbox.ymax | id | geometry | Total Files Read: 1 | Filename(s): | D:/wt-data/nancost-1219 | /files/parcels-145mb | .parquet | 100,000 rows | 1.57s
```
F (S, statistics_propagation alone):
```
TABLE_SCAN | ──────────────────── | Function: | READ_PARQUET | Projections: | id | geometry | Filters: | bbox.xmin<=2606340.0 AND | bbox.xmax>=2600000.0 AND | bbox.ymin<=1212660.0 AND | bbox.ymax>=1206320.0 | Total Files Read: 1 | Filename(s): | D:/wt-data/nancost-1219 | /files/parcels-145mb | .parquet | 25,108 rows | 0.64s
```
D′ (S′, no setting): the same as D with `/files/parcels-s-prime`, 25,108 rows, 0.63s.
E′ (S′, both): the same as E with `/files/parcels-s-prime`, 100,000 rows, 1.47s.
F′ (S′, statistics_propagation alone): the same as F with `/files/parcels-s-prime`, 25,108 rows, 0.59s.

For B, C, E and E′ the `Filters:` block is absent from the scan. In B the log shows a separate FILTER operator above the scan, holding `(area > 4980.356077036669) AND (struct_extract(bbox, 'xmin') <= 2606340.0) AND ...` (A's plan has no FILTER operator). The full plan text of every config is in c-07-run.log, between PLAN-BEGIN and PLAN-END.

THE current_setting LINES AFTER RESET
- Each line is from the explain step, verbatim: `CURRENT_SETTING after reset (explain) B: ""`, and the same for C, E, F, E′ and F′ (all `""`).
- Timed trials, verbatim: `CURRENT_SETTING after reset, timed trials: readings=186 non_empty=0 values=[]`. The 186 are 31 trials times the six setting configurations. Warm-up readings were also all `Some("")`.

MY READING OF THE TABLE (my reading, not measured)
- Both names, p50: B is about 39.9 ms above A (130.3 against 90.4 ms, about 1.44 times). E is about 31.6 ms above D (122.2 against 90.6 ms, about 1.35 times). E′ is about 29.2 ms above D′ (121.5 against 92.3 ms, about 1.32 times).
- C is not worse than B. Putting SET and RESET inside the clock moved p50 by about -1.5 ms (128.8 against 130.3 ms), so SET and RESET themselves add little over the first-batch difference.
- `statistics_propagation` alone shows no cost in this run. F is about 3.5 ms below D at p50 and F′ about 2.8 ms below D′, which is within the spread of the 31 trials (min to max for D is 64.6 to 119.1 ms).
- A plausible mechanism, from the plans: with both names, the filter is not pushed into the scan. The scan reads 100,000 rows and carries the filter columns as projections, and a FILTER operator above it does the work. With `statistics_propagation` alone, the scan plans match the no-setting scans.
- The plans never name row groups, so this run does not show whether any row group was skipped in any configuration.
- With one process, one cold-metadata connection per trial and the file cache warm, the first-batch cost is in the tens of milliseconds. Nothing here speaks to a total drain time or a cold cache.

EACH BUILD AND RUN
All times are UTC (the machine's local clock is UTC+1).

| Step | Command (after the cd) | rc | Start to end |
|---|---|---|---|
| Build | `timeout 5400 cargo test --locked --release -p spatial-engine --test nan_cost_run --no-run` | 0 | hold file created 06:02:28Z; log last written 06:13:00Z; cargo reported `Finished` in 10m 28s |
| Writer | `timeout 1800 cargo test --locked --release -p spatial-engine --test nan_cost_run -- --ignored --exact write_s_prime --nocapture` | 0 | 06:13:14Z to 06:13:28Z; the test ran 9.56 s |
| Timed run | `timeout 2700 cargo test --locked --release -p spatial-engine --test nan_cost_run -- --ignored --exact the_nan_cost_run --nocapture --test-threads=1` | 0 | 06:14:41Z to 06:15:47Z; the test ran 58.77 s |

- The full command line of each is the one the brief gave. Each was a single Bash call with run_in_background, prefixed in the brief's shape with `cd D:/wt/nanprobe-c9f2e354 && powershell.exe -NoProfile -ExecutionPolicy Bypass -File ~/Development/Claude/machine/machine.ps1 hold shared -Project SpatialIDE -What "<what>" -Minutes <n> -MaxWaitMinutes 90 >> D:/wt-data/nancost-1219/m-0N-hold.txt 2>&1 &&`.
- Each cargo command was preceded by `CARGO_TARGET_DIR=D:/wt-targets/nanprobe-1219 TMP=D:/wt-data/nancost-1219/tmp TEMP=D:/wt-data/nancost-1219/tmp CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 NANCOST_FILES=D:/wt-data/nancost-1219/files`.
- Each ended with `> D:/wt-data/nancost-1219/c-0N-<name>.log 2>&1 ; rc=$? ; powershell.exe ... release -Project SpatialIDE >> D:/wt-data/nancost-1219/m-0N-hold.txt 2>&1 ; echo "rc=$rc" >> <log>`.
- The -What texts were `nan cost run: build` (-Minutes 90), `nan cost run: write S prime` (-Minutes 30) and `nan cost run: timed series, machine alone` (-Minutes 45).
- The three logs are c-04-norun.log, c-05-writer.log and c-07-run.log; c-07-run.log is 83686 bytes, under the 20 MB cap.
- Nonzero endings: none, so no tail is needed. c-07-run.log's last lines are `ROWS-EQUAL ... equal=true`, `CURRENT_SETTING after reset, timed trials: readings=186 non_empty=0 values=[]`, `DONE`, `test result: ok. 1 passed`, `rc=0`.
- The timed run had no compile problem and no panic. The build compiled at the first attempt.
- Every timing is one `TRIAL n=... pos=... cfg=... micros=...` line in c-07-run.log (279 lines: 31 trials times 9). The nine `WARMUP` lines are separate and not counted.

THE HOLD LINES AND THE STATUS READINGS
- Each m- file has exactly two lines, a HOLD and a RELEASED. There are no waiting or granted lines, no other project's name, and no wait.
- m-01-hold.txt (build), verbatim:
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:57792 also=bash.exe:62112 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:57792 affinity=FFFF (cores 0-15)
```
- m-02-hold.txt (writer), verbatim:
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:75572 also=bash.exe:64356 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:75572 affinity=FFFF (cores 0-15)
```
- m-03-hold.txt (timed run), verbatim:
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:33604 also=bash.exe:24820 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:33604 affinity=FFFF (cores 0-15)
```
- Hold file times (UTC, from file birth and last write): m-01 06:02:28Z to 06:13:00Z, m-02 06:13:14Z to 06:13:28Z, m-03 06:14:41Z to 06:15:46Z.
- The status readings, before the timed run (c-06) and after it (c-08), both read `holds none`, `bookings none`, `rc=124`, `STATUS-OK`. No other project was holding or booked either time.

STEP 6 STATE
- WT HEAD is c9f2e3544fbc501473f7590e623cbde5ff2d41b1.
- WT porcelain is exactly three untracked lines: `?? engine/tests/nan_cost_run.rs`, `?? engine/tests/nan_disabled_optimizers_probe.rs`, `?? engine/tests/nan_row_group_statistics_probe.rs`.
- Floor check after the timed run: `/c above floor`, `/d above floor`. The floor also held at every other boundary I checked.
- Processes whose command line holds `nancost` or `nan_cost_run`:
  - My first query listed powershell.exe pid 17088. That was my own query process, matched by its own command text, and it had already exited, so I stopped nothing.
  - A second query that excluded its own pid found none.
  - I stopped no process.
- Left in place: the test file, S and S′, and the target.

FILES I WROTE
- In WT: engine/tests/nan_cost_run.rs.
- In D:/wt-data/nancost-1219:
  - c-01-before.txt, c-02-status.sh, c-03-status-step1.txt, c-04-norun.log, c-05-writer.log, c-06-status-before-run.txt, c-07-run.log, c-08-status-after-run.txt;
  - m-01-hold.txt, m-02-hold.txt, m-03-hold.txt;
  - files/parcels-145mb.parquet (the cp of S) and files/parcels-s-prime.parquet (S′);
  - the empty folders tmp and files.
- The target folder D:/wt-targets/nanprobe-1219 was built into.
- I wrote no report file and no other file.

FOUR FAILURE CLASSES (harness)
- **The interface the product exposes.** Partial. The timed statements are composed from `build_sql` and run through duckdb's `stream_arrow` on a fresh `configured_connection()`. They do not go through the engine's stream, its producer thread or its connection lease. The engine's own stream was used only for the three untimed row-count checks, which matched.
- **Result claims point to something that exists.** Every figure above comes from the FIGURE lines in c-07-run.log, which the test computed from its logged TRIAL lines.
- **Operator-facing lines.** None written.
- **The measurement reaches its assertion.** The test asserts nothing about the numbers. It panics only on a row-group count other than 13, which did not occur. Row equality across ways is printed (`ROWS-EQUAL ... equal=true` for all three groups), not asserted.

DEPARTURES FROM THE BRIEF
- The status-check change the custodian gave (c-02 script, STATUS-OK on rc 0 or 124 with both lines) replaced the brief's original check. c-01-before.txt kept the original rc=124 line.
- I made the step 1 checks in three Bash calls instead of one, and I created the folder first with the brief's mkdir.
- I read engine/src/stream.rs, dataset.rs, fixture.rs, predicate.rs, geoparquet.rs and engine/Cargo.toml in WT, and listed engine/tests, to compose the statements and confirm signatures. I read nothing of the records.
- The path and the area's four numbers are bound as parameters, not put in as literals.
- The median is computed by `median("area")` at the start of the run test and its text is formatted into the filter at run time. It is not written into the test's source.
- "First batch" is the first Arrow chunk with rows. No chunk with zero rows occurred before it.
- C's total is the stamp at the first batch plus the separately timed RESET (the drain is not in it), as described above.
- E, F, E′ and F′ use the same shape as B: SET before the clock, RESET after the drain.
- The EXPLAIN ANALYZE plans were taken with the statement's bound parameters. The scan-box excerpts above leave out the box's blank lines; the log keeps them.
- Each configuration's warm-up is one nine-trial pass in the configuration order, not per-configuration blocks.
- In the plan check, the first process query's match was my own powershell (see step 6).
- The launcher's listing of C: and D: free space was not copied; the floor check output is only its two lines.

No call was refused.
