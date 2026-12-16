COVERING P0: STOPPED: P0-1 and P0-2 proceed, but P0-3 hit two of §3's "stops; to the advisor" rows (the term keeps empty-geometry rows that today's clause does not, on files E and E-P; the term and the keep-disjunct leave a NaN-box decodable row out on file N). Every anomaly involves a NaN member. R0 not run, S file not made, P0-4 (R2) not run. Nothing committed or pushed.

REPORT PATH: state/consults/2026-12-16-covering-value-fault-p0-and-r0-tester-report.md (not written by me; the custodian files this message)

## 0. Run facts
- Main HEAD at the run: 6e6b8923cd06d5a8e0abd76df7ae579050cff517 (checked by `git rev-parse HEAD` in D:/wt/covp0 after the run). Worktree D:/wt/covp0; cargo target D:/wt-targets/covp0; data and logs D:/wt-data/covp0-1216/{files,w}. The form was committed at 0407be00bb135acca583e6bdc238a5512ebff75a.
- Test: D:/wt/covp0/engine/tests/covering_value_p0.rs, 56545 bytes, 1507 lines, sha256 d4175c45f7b48950c7e9642b04a4df2ab9e1f5d78af60d1a1dbc6d742aa084f7 (unchanged from the build to the end). `git status --porcelain` at the end shows exactly `?? engine/tests/covering_value_p0.rs`.
- P0-B build: `cargo test -p spatial-engine --test covering_value_p0 --no-run` in the shared hold (m-01-hold.txt), rc=0, "Finished `test` profile [unoptimized + debuginfo] target(s) in 10m 41s", 0 warnings. Log w-01-build.log sha256 540f12ace2903ea7273da6ec30d3b0691e685aea210e8b1b55ad4680555829f1.
- P0-R run: `timeout 600 cargo test -p spatial-engine --test covering_value_p0 -- --nocapture --test-threads=1` in the shared hold (m-02-hold.txt), rc=0, "1 passed; 0 failed; 3 ignored; finished in 2.02s". Log w-02-run.log is 50664 bytes, sha256 bb7d32a6b41f36fdaf0515f0554ccf41b67e3af2956ab47b86f9994fe756d08c. The 344 `P0|` lines taken from it (`grep '^P0|'`) have sha256 4d308f87e23771bfc5978a792c482603e4296f24f875300a6b3029593ab06fc6. Hold files: m-01-hold.txt sha256 8c0957ed...271d63, m-02-hold.txt sha256 5299da4e6afe306d3a5a5311219972b5765c0ce777283a829368b48a5050692c. Both ended with MACHINE_RELEASED.
- Profile: debug_assertions=true (the test profile).
- The three ignored tests (r0_write_s, r0_trial_child, r0_driver) were built but not run.

## 1. Where it stopped, and why
First check the brief set: E-MPt's first look (row 1, a MultiPoint holding one empty Point, in a file declared Point). It ended with a refusal, so I went on: `end=next_into returned Some(Err): Wkb("[P6 placeholder] WKB geometry type 4 met; this open's encoding, geoarrow.point, reads WKB type 1 (Point) only")`, with `streamed ids=[] batches=0`.

Then P0-3 gave these results on main, which fall in two stop rows of §3:

(a) §3's row "the term keeps a row whose geometry is null, an empty geometry under 21 bytes, or an empty Point with a constant's bits, that today's clause, run beside it, does not keep" (stops; to the advisor). Observed at four queries:
  - E q2 and q4: row 2 (empty Polygon, 9 bytes, four NaN members). today=ok[0], term=ok[0, 2], keep-alone=ok[].
  - E-P q2 and q4: row 2 (empty Point, the EMPTY_POINT_WKB_BE bytes, four NaN members). today=ok[0], term=ok[0, 2], keep-alone=ok[].
  - The term's text is `((today) OR keep)`, so a row in the term and in neither of the other two runs is not what a row-wise OR gives. Same shape on N (below): at q3 and q5, today=ok[], keep-alone=ok[], term=ok[1].
  - The rows are in the NaN-member class (E row 2, E-P row 2, N row 1). The NULL-struct rows (E row 1, E-P row 1) were not kept by the term in any run.

(b) §3's row "the term ... leaves out a row with a box of the first kind and a geometry that is not empty" (stops; to the advisor). Observed on file N, row 1 (xmin NaN, other members finite, 93-byte Polygon): N q6 and N q9: today=ok[], term=ok[], keep-alone=ok[], so the row is left out by the term. At N q2 and q4 today=ok[0, 1] and term=ok[0, 1] (row 1 kept by today's clause itself); at q3 and q5 term=ok[1] with today and keep-alone empty. The keep-disjunct alone keeps nothing on N at any area, though row 1's NOT(finite and ordered) conjunct should read true for an xmin of NaN under both IEEE and DuckDB's NaN-largest order (the form's §2.2 says P0 checks both). The first-kind rows of files A and B (NULL struct, NULL member, swapped x) were kept by the term at every area (A rows 1 and 2 at all 9 queries; B row 2 at all 10).

What I do not know: why. The form's H-1 (a NaN row's fate depends on row-group statistics, and a filter the statistics prove always true is not evaluated per row) and H-2 (an OR may remove zone-map pruning) are in the same area. I ran nothing to separate them from a fault in my test's text assembly; I checked that the term as built equals the form's §2.2 text with the placeholders filled (true, 720 bytes each, line 12 of the `P0|` lines below) and that the harness binds are in build_sql's order (path, view.xmax, view.xmin, view.ymax, view.ymin: `params![ps, a[2], a[0], a[3], a[1]]` in run_text). I claim no cause.

Per the brief I stopped: no S file was made, no R0 was run, no hold was taken after the P0-R run.

## 2. §3's table, row by row
1. "The first look over E or E-P ends with an engine.wkb refusal at row 1 or row 2" (proceeds): observed. E: `Wkb("polygon with zero rings")`. E-P: `Wkb("a Point with a NaN coordinate was met (WKB writes an empty Point with NaN coordinates)")`. Both with streamed ids=[], batches=0. Row 0 was not streamed either (the refusal arrives with no batch). PROCEEDS.
2. "The first look over E or E-P ends clean, or streams row 1 or row 2" (stops): not observed.
3. "The first look over E-MP, E-R3 or E-MPt streams row 0 and ends with an engine.wkb refusal at row 1" (proceeds): the first look of each ends with a Wkb refusal (E-MP `[P6 placeholder] MultiPolygon part 0 has zero rings`; E-R3 `ring 0 has 0 positions; a closed ring needs at least 4`; E-MPt as quoted in section 1). Row 0 is NOT streamed (ids=[], batches=0 for all three, as for E and E-P). The table's words "streams row 0" are not met literally; the refusal and the absent row 1 are. I read it as this row's outcome and name the difference here. It is not a "stops" row. PROCEEDS, with this wording difference for the advisor.
4. "... streams row 1, or ends clean" (amendment): not observed.
5. "An area query ends clean and streams neither row 1 nor row 2" (proceeds): all 20 area queries (q2, q4, q6, q9 over E, E-P, E-MP, E-R3, E-MPt) end clean. q2 and q4 stream [0]; q6 and q9 stream []. PROCEEDS.
6. "An area query streams row 2 and stops by name" (proceeds): not observed.
7. "An area query streams row 1" (stops): not observed.
8. "The open refuses a P0-2 file" (stops): not observed; all five opened Ok, covering().is_some()=true, sanity_level=NotChecked.
9. "P0-3: the keep-disjunct alone keeps E row 1 or row 2" (stops): not observed (keep-alone=ok[] at E q2, q4, q6, q9).
10. "P0-3: a constant does not bind without a CAST, or the keep-disjunct alone keeps E-P row 1 or row 2, or the serializer gives a constant a class P3 forbids" (item 3's fallback): not observed. Both `\xHH` literals bound with no CAST (H-4: `WHERE geometry = LE literal` returned E-P ok[1], `= BE literal` returned ok[2]). keep-alone on E-P is ok[] at all four areas. The serializer's 7 CONSTANT nodes are class CONSTANT, type VALUE_CONSTANT: one INTEGER (21), two VARCHAR (the two literals, each the right side of a COMPARE_NOTEQUAL whose left is the geometry COLUMN_REF, no CAST node), four DOUBLE. The P3 walk's one forbidden node is `function octet_length (is_operator=false)`, which the form's §2.2 and §4 O-2 name as the exempt function; parameters=4. NOT TRIGGERED.
11. "P0-3: the term keeps a row with a sound box whose box misses the area, or leaves out a row with a box of the first kind and a geometry that is not empty" (stops): the first half did not happen (stored-box-rows-where-term-differs-from-box-test is [] on all 33 CHECK lines). The second half happened on N q6 and q9 (section 1 (b)). STOPS.
12. "P0-3: the term keeps a row whose geometry is null, an empty geometry under 21 bytes, or an empty Point with a constant's bits, that today's clause does not keep" (stops): happened on E q2, E q4, E-P q2, E-P q4 (section 1 (a)). STOPS.
13. "P0-1: a type binds today and not with the term, or a numeric constant does not read back as f64::MAX" (stops): not observed. Today's clause and the term bound and ran on DOUBLE, FLOAT, INT32, INT64, DECIMAL(18,3) leaves and on Binary, LargeBinary and BinaryView geometry columns, with no error; the two constants read back equal to f64::MAX and -f64::MAX (DuckDB type DOUBLE); a query matching no row returned none, no error (q9 today and term on the three geometry-column files). On the five leaf files the term kept [0, 1, 2, 3] / [0, 2, 3] / [2, 3] at q2 / q4 / q9, each a superset of today's. NOT TRIGGERED.
14. "R0: the term's read volume is up by more than 5 points" : not run (stopped).

Reading P0-1 and P0-2 and the rest of P0-3 only (rows 1, 3, 5, 8, 9, 10, 13): proceed. Rows 11 and 12 stop. Per the brief I did not choose a way forward.

## 3. R0's method (written down before any run; not run)
From kernel/RESULTS.md's scale pass and first_batch_factorial.rs (read by me; the harness in the test follows it): S file spec: 100,000 features, 100 average vertices, hole every 7th, seed 0x5EED_2056_0000_0007, chunk 8,192, row-group 8,192, DeclaredBySource; the table's size 151,629,665 bytes and sha256 prefix fe61e704fcc01d40; baseline ScanOnly near-quarter 78,579,653 bytes (51.8 %), 1/64 22,444,625 bytes (14.8 %), rows 25,281 and 1,600. Read volume is GetProcessIoCounters read_bytes over the whole trial (before Dataset::open to after the drain), one process per trial, n=7, with interleaved order. The S file is not at target/slice-evidence/first-batch/parcels-145mb.parquet in the worktree; the writer r0_write_s (the scale pass's own writer and spec) is in the test. Not run. Departure noted in advance: the test profile (dev) is not the scale pass's release flags; read volume is logical bytes, drain times would be labelled not R6's measure.

## 4. File hashes after the last run (all 16 files in D:/wt-data/covp0-1216/files; sha256 recomputed by `sha256sum`, size by `stat -c %s`; equal to those the run printed)
```
4977 de9ce22a3b284544b3fe5904261dfd630abf6e75170b77d213980621fd986002 file-a-nullable-covering.parquet
4779 3e634fb00b3684273bb35f6ef6a98fdf6baf9926b64388bda47b39c201131a3a file-b-fixture-rows-with-bounds.parquet
4666 cb898e73623bba7c0b2ef90346aed64b8536c5a13b40f2b3771635ebbacc66cd file-n-nan-member.parquet
4875 aa1dd3657ba4653bbbf7fa288a2dfac6f2ce703a40535e08bd7ffce7e2340775 p0-1-geom-binary.parquet
4875 f92d6c1f68af3a2a66f745c2b44a67bc3639ef8a6e86f34f4e5d8e0b1a5c94ad p0-1-geom-binaryview.parquet
4875 0e1b2517c7979f529f91c6d3c83cd6d0b085d9c67c76f24cef0c3de8707d502f p0-1-geom-largebinary.parquet
5172 e2dbc8b6730434d0bb83a6afd90538d041e2c4405b5b418cddbd7d7b1c11def0 p0-1-leaf-dec183.parquet
4984 829c8d3b7b4b579edb6f22d12fca42299d737de6fb8a2522aec26719833f15da p0-1-leaf-f32.parquet
5116 d9a9bb3e6734985d8506a2f8664b68a8ba1b8be553e737fd8605420454b46011 p0-1-leaf-f64.parquet
4984 69fcc603ddea2c48576201612db65a4dffb17db5bda18443d302a4a20122c3d4 p0-1-leaf-i32.parquet
5116 fc5efdf3dfaacd9d464708b291adf4aeb3f0cf45ccf6a4c0530ffcb76b92a507 p0-1-leaf-i64.parquet
4726 3a875d67672a3e22c97f59cbc81db4d867a103fa9c833c29e1716c61f73b625c p0-file-e-mp-multipolygon-declared.parquet
4566 d5de260e2927e75a26057f08257e907c842a0a0904b5cc5ce04bf4c10919bab2 p0-file-e-mpt-point-declared.parquet
4611 2702c61c871a55d29108ef7a068ee06129843eda9a7a5a4516a9ecc28f0f71dc p0-file-e-p-point-declared.parquet
4712 a3bb24db4aee574c082379fafb99a61b23ab58f998a407fead0ecf5e97ebea43 p0-file-e-polygon-declared.parquet
4703 469e31ed8756461947aa4117979a02bc4fbdc6e291ff109226c05012899c2d57 p0-file-e-r3-polygon-declared.parquet
```
The probe's three files written again by the probe's own writers (B, A, N) have the same sha256 as the probe's recorded values (the run printed both; they are equal).

## 5. df (`df -m /d /c`, MB available)
- After the P0-R run: D: 197522 free (59 % used), C: 40651 free (92 % used).
- At the end: D: 197315 free, C: 40649 free. C: stays above the 35 GB floor. (I did not record df before the build in this report's material.)

## 6. Files read
The committed form (all of §3, §2.2, §2.3, §0's hypotheses, §7's constants, §9 and the table); `engine/tests/covering_value_probe.rs` from the probe's worktree (12559 bytes, sha256 45131338...c6c) and the probe's report; `engine/src/stream.rs`, `dataset.rs`, `geoparquet.rs`, `fixture.rs`, `error.rs`, `engine/Cargo.toml`, the root `Cargo.toml` profiles; `kernel/RESULTS.md` (scale-pass baseline section); `kernel/tests/first_batch_factorial.rs`; `engine/tests/admission_property_campaign.rs` (forbidden_in copied); the run logs and hold files listed above.

## 7. Paths needed and not given
None beyond the ones I used: D:/wt/covp0, D:/wt-targets/covp0, D:/wt-data/covp0-1216/{files,w}. The S file was not found in the worktree and was not generated, because I stopped before step 4.

## 8. Departures from the brief or the form
1. The R0 driver and the S writer were put in the same single test file as `#[ignore]` tests so that no second build would be needed; they did not run. The brief said the instrument is one untracked engine test, which it is.
2. The first look streams neither row 0 nor any row for E, E-P, E-MP, E-R3 and E-MPt (see table row 3). §3's wording "streams row 0" is not met literally.
3. The test prints more than the form lists: the stored values and geometry bytes of each file, the keep-disjunct run alone, and the CHECK lines. These are extra observations, not changed ones.
4. E-R3's row 1 (a 21-byte Polygon of three empty rings, NULL struct) is not in P0-3's file list (the form names E, E-P, A, B, N). Its length is 21, so it passes the term's length guard; P0-3 as written does not run it.
5. The engine's P0-2 queries use the engine's own build_sql path, not the test's text runs; E q2 and q4 streamed [0] through the engine, while the raw text of the term keeps row 2 as well. These are different paths and I report both.
6. R0 would have run in the test (dev) profile, not the scale pass's release flags (moot).

## 9. The test file, whole (`D:/wt/covp0/engine/tests/covering_value_p0.rs`, 56545 bytes, 1507 lines, sha256 d4175c45f7b48950c7e9642b04a4df2ab9e1f5d78af60d1a1dbc6d742aa084f7)

````rust
//! THROWAWAY P0 (untracked). The covering-value fault's P0-1, P0-2, P0-3 (and, as ignored tests run
//! by name, R0 and the S raster writer), per the committed full form's section 3, on the probe's
//! method. Asserts only that its files were written. Every query runs and prints. Every observation
//! line begins `P0|`. Files go under FILES_DIR.

use std::collections::BTreeMap;
use std::path::{Path, PathBuf};
use std::sync::Arc;
use std::time::Instant;

use arrow::array::{
    Array, ArrayRef, BinaryBuilder, BinaryViewBuilder, Decimal128Array, Float32Array, Float64Array,
    Int32Array, Int64Array, LargeBinaryBuilder, RecordBatch, StructArray, UInt64Array,
    UInt64Builder,
};
use arrow::buffer::NullBuffer;
use arrow::datatypes::{DataType, Field, Fields, Schema};
use parquet::arrow::ArrowWriter;
use parquet::file::metadata::KeyValue;
use parquet::file::properties::WriterProperties;
use serde_json::Value;

use spatial_engine::fixture::{
    configured_connection, encode_point, write_geoparquet, FixtureSpec, GeometryMode, LicenseMode,
    LV95_PROJJSON,
};
use spatial_engine::wkb::encode_polygon;
use spatial_engine::{Bbox, CancelToken, Dataset, ViewportQuery};

const FILES_DIR: &str = "D:/wt-data/covp0-1216/files";

// ---- the form's section 7 constants, written out ---------------------------------------------------

/// MIN_DECODABLE_WKB_BYTES.
const MIN_DECODABLE_WKB_BYTES: usize = 21;
/// EMPTY_POINT_WKB_LE: 01, then 01 00 00 00, then 00 00 00 00 00 00 F8 7F twice.
const EMPTY_POINT_WKB_LE: [u8; 21] = [
    0x01, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0xF8, 0x7F, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0xF8, 0x7F,
];
/// EMPTY_POINT_WKB_BE: 00, then 00 00 00 01, then 7F F8 00 00 00 00 00 00 twice.
const EMPTY_POINT_WKB_BE: [u8; 21] = [
    0x00, 0x00, 0x00, 0x00, 0x01, 0x7F, 0xF8, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x7F, 0xF8, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00,
];

// ---- the clause texts, as build_sql and the form's 2.2 give them -----------------------------------

const XMIN: &str = "\"bbox\".\"xmin\"";
const XMAX: &str = "\"bbox\".\"xmax\"";
const YMIN: &str = "\"bbox\".\"ymin\"";
const YMAX: &str = "\"bbox\".\"ymax\"";
const GEOM: &str = "\"geometry\"";

/// build_sql's SELECT list and FROM for a native identity and no projection.
const SELECT_FROM: &str =
    "SELECT \"id\" AS \"id\", \"geometry\" FROM read_parquet(?, hive_partitioning = 0)";

fn blob_literal(b: &[u8]) -> String {
    let mut s = String::from("'");
    for x in b {
        s.push_str(&format!("\\x{x:02X}"));
    }
    s.push('\'');
    s
}

/// Today's four comparisons, as the plain arm writes them.
fn today_text() -> String {
    format!("{XMIN} <= ? AND {XMAX} >= ? AND {YMIN} <= ? AND {YMAX} >= ?")
}

/// The keep-disjunct (the term's second branch), with no binds.
fn keep_text() -> String {
    let hi = format!("{:e}", f64::MAX);
    let lo = format!("-{hi}");
    let le = blob_literal(&EMPTY_POINT_WKB_LE);
    let be = blob_literal(&EMPTY_POINT_WKB_BE);
    format!(
        "({GEOM} IS NOT NULL AND octet_length({GEOM}) >= {MIN_DECODABLE_WKB_BYTES} AND {GEOM} <> {le} AND {GEOM} <> {be} AND ({XMIN} IS NULL OR {YMIN} IS NULL OR {XMAX} IS NULL OR {YMAX} IS NULL OR NOT ({XMIN} >= {lo} AND {XMIN} <= {XMAX} AND {XMAX} <= {hi} AND {YMIN} >= {lo} AND {YMIN} <= {YMAX} AND {YMAX} <= {hi})))"
    )
}

/// The term for the map entries, without a predicate: the WHERE is this alone.
fn term_text() -> String {
    format!("(({}) OR {})", today_text(), keep_text())
}

// ---- small helpers ---------------------------------------------------------------------------------

fn one_line(s: &str) -> String {
    s.replace("\r\n", " / ").replace('\n', " / ").replace('\r', " / ")
}

fn p(s: impl AsRef<str>) {
    println!("P0|{}", one_line(s.as_ref()));
}

fn hex(b: &[u8]) -> String {
    b.iter().map(|x| format!("{x:02X}")).collect()
}

fn sha256_file(path: &Path) -> String {
    use sha2::{Digest, Sha256};
    use std::io::Read;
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

fn files_dir() -> PathBuf {
    let d = PathBuf::from(FILES_DIR);
    std::fs::create_dir_all(&d).unwrap();
    d
}

fn fpath(name: &str) -> PathBuf {
    PathBuf::from(format!("{FILES_DIR}/{name}"))
}

struct Ctx {
    written: Vec<PathBuf>,
    write_failures: usize,
}

fn announce(ctx: &mut Ctx, tag: &str, path: &Path, res: Result<(), String>) -> bool {
    match res {
        Ok(()) if path.exists() => {
            p(format!(
                "FILE {tag} path={} size={} sha256={}",
                path.display(),
                std::fs::metadata(path).unwrap().len(),
                sha256_file(path)
            ));
            ctx.written.push(path.to_path_buf());
            true
        }
        Ok(()) => {
            p(format!("FILE {tag} path={} NOT-ON-DISK-AFTER-WRITE", path.display()));
            ctx.write_failures += 1;
            false
        }
        Err(e) => {
            p(format!("FILE {tag} path={} WRITE-FAILED: {}", path.display(), e));
            ctx.write_failures += 1;
            false
        }
    }
}

// ---- the probe's three writers, copied (D:/wt/covprobe/engine/tests/covering_value_probe.rs) -------

#[derive(Clone)]
struct Row {
    id: u64,
    what: &'static str,
    /// the true polygon's extent, [xmin, ymin, xmax, ymax]
    rect: [f64; 4],
    damaged: bool,
    /// the stored covering is a box inside the true one (the inward case)
    inward: Option<[f64; 4]>,
    /// the stored covering is the swapped-x case
    swapped_x: bool,
}

fn square(x: f64, y: f64, s: f64) -> Vec<Vec<[f64; 2]>> {
    vec![vec![[x, y], [x + s, y], [x + s, y + s], [x, y + s], [x, y]]]
}

const E0: f64 = 2_600_000.0;
const N0: f64 = 1_200_000.0;
const S: f64 = 300.0;

fn row_at(i: u64, what: &'static str, damaged: bool) -> Row {
    let x = E0 + i as f64 * 1000.0;
    Row { id: i, what, rect: [x, N0, x + S, N0 + S], damaged, inward: None, swapped_x: false }
}

fn rows_b() -> Vec<(Row, [f64; 4])> {
    let c = row_at(0, "control", false);
    let z = row_at(1, "zeros", true);
    let mut sw = row_at(2, "swapped-x", true);
    sw.swapped_x = true;
    let mut inw = row_at(3, "inward-100m", true);
    let r = inw.rect;
    inw.inward = Some([r[0] + 100.0, r[1] + 100.0, r[2] - 100.0, r[3] - 100.0]);
    let sr = sw.rect;
    let ir = inw.inward.unwrap();
    vec![
        (c.clone(), c.rect),
        (z, [0.0, 0.0, 0.0, 0.0]),
        (sw, [sr[2], sr[1], sr[0], sr[3]]),
        (inw, ir),
    ]
}

fn write_b(path: &Path) -> Vec<Row> {
    let rows = rows_b();
    let spec = FixtureSpec {
        geometry: GeometryMode::RowsWithBounds(
            rows.iter()
                .map(|(r, b)| (encode_polygon(&square(r.rect[0], r.rect[1], S)), *b))
                .collect(),
        ),
        ..Default::default()
    };
    write_geoparquet(path, &spec).expect("fixture write B");
    rows.into_iter().map(|(r, _)| r).collect()
}

fn write_n(path: &Path) -> Result<Vec<Row>, String> {
    let c = row_at(0, "control", false);
    let n = row_at(1, "xmin-NaN", true);
    let r = n.rect;
    let spec = FixtureSpec {
        geometry: GeometryMode::RowsWithBounds(vec![
            (encode_polygon(&square(c.rect[0], c.rect[1], S)), c.rect),
            (encode_polygon(&square(r[0], r[1], S)), [f64::NAN, r[1], r[2], r[3]]),
        ]),
        ..Default::default()
    };
    write_geoparquet(path, &spec).map_err(|e| format!("{e:?}"))?;
    Ok(vec![c, n])
}

/// File A: a local ArrowWriter; struct and its four children all nullable.
fn write_a(path: &Path) -> Vec<Row> {
    let rows = vec![
        row_at(0, "control", false),
        row_at(1, "struct-NULL", true),
        row_at(2, "xmin-member-NULL", true),
    ];
    let mut ids = UInt64Builder::new();
    let mut geoms = BinaryBuilder::new();
    let (mut x0, mut y0, mut x1, mut y1): (
        Vec<Option<f64>>,
        Vec<Option<f64>>,
        Vec<Option<f64>>,
        Vec<Option<f64>>,
    ) = (vec![], vec![], vec![], vec![]);
    for r in &rows {
        ids.append_value(r.id);
        geoms.append_value(encode_polygon(&square(r.rect[0], r.rect[1], S)));
        x0.push(if r.what == "xmin-member-NULL" { None } else { Some(r.rect[0]) });
        y0.push(Some(r.rect[1]));
        x1.push(Some(r.rect[2]));
        y1.push(Some(r.rect[3]));
    }
    let child_fields: Vec<Field> = ["xmin", "ymin", "xmax", "ymax"]
        .iter()
        .map(|c| Field::new(*c, DataType::Float64, true))
        .collect();
    let arrays: Vec<ArrayRef> = vec![
        Arc::new(Float64Array::from(x0)),
        Arc::new(Float64Array::from(y0)),
        Arc::new(Float64Array::from(x1)),
        Arc::new(Float64Array::from(y1)),
    ];
    let nulls = NullBuffer::from(vec![true, false, true]);
    let st = StructArray::new(Fields::from(child_fields.clone()), arrays, Some(nulls));
    let schema = Arc::new(Schema::new(vec![
        Field::new("id", DataType::UInt64, false),
        Field::new("geometry", DataType::Binary, false),
        Field::new("bbox", DataType::Struct(Fields::from(child_fields)), true),
    ]));
    let batch = RecordBatch::try_new(
        schema.clone(),
        vec![Arc::new(ids.finish()), Arc::new(geoms.finish()), Arc::new(st)],
    )
    .unwrap();
    let covering = "{\"bbox\":{\"xmin\":[\"bbox\",\"xmin\"],\"ymin\":[\"bbox\",\"ymin\"],\"xmax\":[\"bbox\",\"xmax\"],\"ymax\":[\"bbox\",\"ymax\"]}}";
    let geo = format!(
        "{{\"version\":\"1.1.0\",\"primary_column\":\"geometry\",\"columns\":{{\"geometry\":{{\
          \"encoding\":\"WKB\",\"geometry_types\":[\"Polygon\"],\"covering\":{covering},\"crs\":{}}}}}}}",
        LV95_PROJJSON
    );
    let props = WriterProperties::builder()
        .set_key_value_metadata(Some(vec![KeyValue::new("geo".to_string(), geo)]))
        .build();
    let f = std::fs::File::create(path).unwrap();
    let mut w = ArrowWriter::try_new(f, schema, Some(props)).unwrap();
    w.write(&batch).unwrap();
    w.close().unwrap();
    rows
}

// ---- P0's own writer: the shape of the probe's file A, with the leaf and geometry types chosen -------

#[derive(Clone, Copy, Debug)]
enum Leaf {
    F64,
    F32,
    I32,
    I64,
    Dec183,
}

#[derive(Clone, Copy, Debug)]
enum GeomCol {
    Binary,
    LargeBinary,
    BinaryView,
}

/// How a row's stored box reads, for P0-3's mechanical checks.
#[derive(Clone, Copy)]
enum Bx {
    /// finite and ordered: the four comparisons judge it (a sound box, or one of the second kind)
    Stored([f64; 4]),
    /// of the first kind: NULL struct, a NULL member, NaN, infinite, or inverted
    First,
}

/// How a row's geometry reads, for P0-3's mechanical checks.
#[derive(Clone, Copy, PartialEq)]
enum Gm {
    /// non-empty, and the open's encoding decodes it
    Decodable,
    /// null, an empty geometry under 21 bytes, or an empty Point with a constant's bits
    ProtectedEmpty,
}

#[derive(Clone)]
struct CRow {
    id: u64,
    what: String,
    wkb: Vec<u8>,
    /// [xmin, ymin, xmax, ymax]; None is a NULL struct
    bbox: Option<[Option<f64>; 4]>,
    bx: Bx,
    gm: Gm,
}

fn sq_row(id: u64, what: &str, x: f64, y: f64) -> CRow {
    let b = [x, y, x + S, y + S];
    CRow {
        id,
        what: what.to_string(),
        wkb: encode_polygon(&square(x, y, S)),
        bbox: Some([Some(b[0]), Some(b[1]), Some(b[2]), Some(b[3])]),
        bx: Bx::Stored(b),
        gm: Gm::Decodable,
    }
}

fn pt_row(id: u64, what: &str, x: f64, y: f64) -> CRow {
    CRow {
        id,
        what: what.to_string(),
        wkb: encode_point(x, y),
        bbox: Some([Some(x), Some(y), Some(x), Some(y)]),
        bx: Bx::Stored([x, y, x, y]),
        gm: Gm::Decodable,
    }
}

fn null_struct_row(id: u64, what: &str, wkb: Vec<u8>, gm: Gm) -> CRow {
    CRow { id, what: what.to_string(), wkb, bbox: None, bx: Bx::First, gm }
}

fn nan_row(id: u64, what: &str, wkb: Vec<u8>, gm: Gm) -> CRow {
    let n = Some(f64::NAN);
    CRow { id, what: what.to_string(), wkb, bbox: Some([n, n, n, n]), bx: Bx::First, gm }
}

fn leaf_array(leaf: Leaf, v: &[Option<f64>]) -> (DataType, ArrayRef) {
    match leaf {
        Leaf::F64 => {
            let a: ArrayRef = Arc::new(Float64Array::from(v.to_vec()));
            (DataType::Float64, a)
        }
        Leaf::F32 => {
            let a: ArrayRef = Arc::new(Float32Array::from(
                v.iter().map(|x| x.map(|y| y as f32)).collect::<Vec<Option<f32>>>(),
            ));
            (DataType::Float32, a)
        }
        Leaf::I32 => {
            let a: ArrayRef = Arc::new(Int32Array::from(
                v.iter().map(|x| x.map(|y| y as i32)).collect::<Vec<Option<i32>>>(),
            ));
            (DataType::Int32, a)
        }
        Leaf::I64 => {
            let a: ArrayRef = Arc::new(Int64Array::from(
                v.iter().map(|x| x.map(|y| y as i64)).collect::<Vec<Option<i64>>>(),
            ));
            (DataType::Int64, a)
        }
        Leaf::Dec183 => {
            let a: ArrayRef = Arc::new(
                Decimal128Array::from(
                    v.iter()
                        .map(|x| x.map(|y| (y * 1000.0).round() as i128))
                        .collect::<Vec<Option<i128>>>(),
                )
                .with_precision_and_scale(18, 3)
                .unwrap(),
            );
            (DataType::Decimal128(18, 3), a)
        }
    }
}

fn write_cov_file(
    path: &Path,
    rows: &[CRow],
    declared: &str,
    leaf: Leaf,
    gcol: GeomCol,
) -> Result<(), String> {
    let mut ids = UInt64Builder::new();
    for r in rows {
        ids.append_value(r.id);
    }
    let (gtype, geom): (DataType, ArrayRef) = match gcol {
        GeomCol::Binary => {
            let mut b = BinaryBuilder::new();
            for r in rows {
                b.append_value(&r.wkb);
            }
            let a: ArrayRef = Arc::new(b.finish());
            (DataType::Binary, a)
        }
        GeomCol::LargeBinary => {
            let mut b = LargeBinaryBuilder::new();
            for r in rows {
                b.append_value(&r.wkb);
            }
            let a: ArrayRef = Arc::new(b.finish());
            (DataType::LargeBinary, a)
        }
        GeomCol::BinaryView => {
            let mut b = BinaryViewBuilder::new();
            for r in rows {
                b.append_value(&r.wkb);
            }
            let a: ArrayRef = Arc::new(b.finish());
            (DataType::BinaryView, a)
        }
    };
    let mut cols: Vec<Vec<Option<f64>>> = vec![vec![], vec![], vec![], vec![]];
    let mut valid: Vec<bool> = vec![];
    for r in rows {
        match r.bbox {
            Some(b) => {
                valid.push(true);
                for k in 0..4 {
                    cols[k].push(b[k]);
                }
            }
            None => {
                valid.push(false);
                for c in cols.iter_mut() {
                    c.push(None);
                }
            }
        }
    }
    let names = ["xmin", "ymin", "xmax", "ymax"];
    let mut child_fields: Vec<Field> = vec![];
    let mut arrays: Vec<ArrayRef> = vec![];
    for (k, n) in names.iter().enumerate() {
        let (dt, arr) = leaf_array(leaf, &cols[k]);
        child_fields.push(Field::new(*n, dt, true));
        arrays.push(arr);
    }
    let st = StructArray::new(
        Fields::from(child_fields.clone()),
        arrays,
        Some(NullBuffer::from(valid)),
    );
    let schema = Arc::new(Schema::new(vec![
        Field::new("id", DataType::UInt64, false),
        Field::new("geometry", gtype, false),
        Field::new("bbox", DataType::Struct(Fields::from(child_fields)), true),
    ]));
    let batch = RecordBatch::try_new(
        schema.clone(),
        vec![Arc::new(ids.finish()), geom, Arc::new(st)],
    )
    .map_err(|e| format!("batch: {e}"))?;
    let covering = "{\"bbox\":{\"xmin\":[\"bbox\",\"xmin\"],\"ymin\":[\"bbox\",\"ymin\"],\"xmax\":[\"bbox\",\"xmax\"],\"ymax\":[\"bbox\",\"ymax\"]}}";
    let geo = format!(
        "{{\"version\":\"1.1.0\",\"primary_column\":\"geometry\",\"columns\":{{\"geometry\":{{\
          \"encoding\":\"WKB\",\"geometry_types\":[\"{declared}\"],\"covering\":{covering},\"crs\":{}}}}}}}",
        LV95_PROJJSON
    );
    let props = WriterProperties::builder()
        .set_key_value_metadata(Some(vec![KeyValue::new("geo".to_string(), geo)]))
        .build();
    let f = std::fs::File::create(path).map_err(|e| format!("create: {e}"))?;
    let mut w = ArrowWriter::try_new(f, schema, Some(props)).map_err(|e| format!("writer: {e}"))?;
    w.write(&batch).map_err(|e| format!("write: {e}"))?;
    w.close().map_err(|e| format!("close: {e}"))?;
    Ok(())
}

// ---- reading back -----------------------------------------------------------------------------------

fn dump_stored(path: &Path) {
    let conn = configured_connection().expect("conn");
    let sql = "SELECT id, CAST(bbox IS NULL AS VARCHAR), CAST(bbox.xmin AS VARCHAR), CAST(bbox.ymin AS VARCHAR), \
               CAST(bbox.xmax AS VARCHAR), CAST(bbox.ymax AS VARCHAR) FROM read_parquet(?) ORDER BY id";
    let mut stmt = match conn.prepare(sql) {
        Ok(s) => s,
        Err(e) => {
            p(format!("  stored: PREPARE FAILED {e}"));
            return;
        }
    };
    let mut rows = match stmt.query([path.to_str().unwrap()]) {
        Ok(r) => r,
        Err(e) => {
            p(format!("  stored: QUERY FAILED {e}"));
            return;
        }
    };
    while let Ok(Some(r)) = rows.next() {
        let id: u64 = r.get(0).unwrap();
        let g = |i: usize| -> String {
            match r.get::<_, Option<String>>(i).unwrap() {
                Some(s) => s,
                None => "NULL".to_string(),
            }
        };
        p(format!(
            "  stored id={id} struct_is_null={} xmin={} ymin={} xmax={} ymax={}",
            g(1),
            g(2),
            g(3),
            g(4),
            g(5)
        ));
    }
    drop(rows);
    drop(stmt);
    let sql2 = "SELECT id, octet_length(geometry), hex(geometry) FROM read_parquet(?) ORDER BY id";
    if let Ok(mut stmt2) = conn.prepare(sql2) {
        if let Ok(mut rows2) = stmt2.query([path.to_str().unwrap()]) {
            while let Ok(Some(r)) = rows2.next() {
                let id: u64 = r.get(0).unwrap();
                let len: Option<i64> = r.get(1).ok();
                let h: Option<String> = r.get(2).ok();
                p(format!("  stored-geom id={id} octet_length={len:?} hex={}", h.unwrap_or_default()));
            }
        }
    }
}

fn ids_of(buf: &[u8]) -> Result<Vec<u64>, String> {
    let r = arrow::ipc::reader::StreamReader::try_new(std::io::Cursor::new(buf), None)
        .map_err(|e| format!("ipc: {e}"))?;
    let mut out = vec![];
    for b in r {
        let b = b.map_err(|e| format!("ipc batch: {e}"))?;
        let idx = b.schema().index_of("id").map_err(|e| format!("no id column: {e}"))?;
        match b.column(idx).as_any().downcast_ref::<UInt64Array>() {
            Some(a) => out.extend(a.values().iter().copied()),
            None => return Err(format!("id column not UInt64: {:?}", b.schema())),
        }
    }
    Ok(out)
}

fn area_text(area: Option<[f64; 4]>) -> String {
    match area {
        None => "none".to_string(),
        Some(a) => format!("[{}, {}, {}, {}]", a[0], a[1], a[2], a[3]),
    }
}

/// One stream through the product interface: stream_with_cancel, then next_into until it ends.
fn stream_run(ds: &Dataset, label: &str, area: Option<[f64; 4]>, limit: Option<u64>) {
    let mut q = match area {
        None => ViewportQuery::all(),
        Some(a) => ViewportQuery::viewport(
            Bbox { xmin: a[0], ymin: a[1], xmax: a[2], ymax: a[3] },
            "EPSG:2056",
        ),
    };
    q.limit = limit;
    let mut streamed: Vec<u64> = vec![];
    let mut batches = 0usize;
    let end: String;
    match ds.stream_with_cancel(&q, CancelToken::new()) {
        Err(e) => end = format!("stream() refused: {e:?} / display: {e}"),
        Ok(mut s) => {
            let mut buf = Vec::new();
            loop {
                buf.clear();
                match s.next_into(&mut buf) {
                    None => {
                        end = "next_into returned None (clean end)".to_string();
                        break;
                    }
                    Some(Err(e)) => {
                        end = format!("next_into returned Some(Err): {e:?} / display: {e}");
                        break;
                    }
                    Some(Ok(_info)) => {
                        batches += 1;
                        match ids_of(&buf) {
                            Ok(v) => streamed.extend(v),
                            Err(e) => p(format!("    decode problem: {e}")),
                        }
                    }
                }
            }
        }
    }
    p(format!("  {label} area={} limit={:?}", area_text(area), limit));
    p(format!("    streamed ids={streamed:?} batches={batches}"));
    p(format!("    end={end}"));
}

fn open_report(path: &Path) -> Option<Dataset> {
    match Dataset::open(path) {
        Err(e) => {
            p(format!("  OPEN REFUSED: {e:?} / display: {e}"));
            None
        }
        Ok(d) => {
            p(format!(
                "  OPEN Ok; covering().is_some()={} covering={:?} geometry_encoding={:?}",
                d.covering().is_some(),
                d.covering(),
                d.geometry_encoding()
            ));
            match d.admission() {
                Some(a) => p(format!(
                    "  admission sanity_level={:?} sanity_reason={:?}",
                    a.sanity_level, a.sanity_reason
                )),
                None => p("  admission None"),
            }
            Some(d)
        }
    }
}

// ---- the five P0-2 files ----------------------------------------------------------------------------

struct F {
    tag: &'static str,
    path: PathBuf,
    rows: Vec<CRow>,
    /// the control's extent [xmin, ymin, xmax, ymax]
    ctrl: [f64; 4],
    declared: &'static str,
}

fn empty_polygon_wkb() -> Vec<u8> {
    vec![1, 3, 0, 0, 0, 0, 0, 0, 0]
}

/// 27 bytes: 01, 06 00 00 00, 02 00 00 00, then twice: 01, 03 00 00 00, 00 00 00 00.
fn mp_two_empty_parts_wkb() -> Vec<u8> {
    let mut v = vec![1u8, 6, 0, 0, 0, 2, 0, 0, 0];
    for _ in 0..2 {
        v.extend_from_slice(&[1, 3, 0, 0, 0, 0, 0, 0, 0]);
    }
    v
}

/// 21 bytes: 01, 03 00 00 00, 03 00 00 00, then three times 00 00 00 00.
fn polygon_three_empty_rings_wkb() -> Vec<u8> {
    let mut v = vec![1u8, 3, 0, 0, 0, 3, 0, 0, 0];
    for _ in 0..3 {
        v.extend_from_slice(&[0, 0, 0, 0]);
    }
    v
}

/// 30 bytes: 01, 04 00 00 00, 01 00 00 00, then EMPTY_POINT_WKB_LE.
fn multipoint_one_empty_point_wkb() -> Vec<u8> {
    let mut v = vec![1u8, 4, 0, 0, 0, 1, 0, 0, 0];
    v.extend_from_slice(&EMPTY_POINT_WKB_LE);
    v
}

fn p02_files() -> Vec<F> {
    let poly_ctrl = [E0, N0, E0 + S, N0 + S];
    let pt = (E0 + 150.0, N0 + 150.0);
    let pt_ctrl = [pt.0, pt.1, pt.0, pt.1];
    vec![
        F {
            tag: "E",
            path: fpath("p0-file-e-polygon-declared.parquet"),
            rows: vec![
                sq_row(0, "control 300 m square", E0, N0),
                null_struct_row(1, "empty Polygon (9 bytes), NULL struct", empty_polygon_wkb(), Gm::ProtectedEmpty),
                nan_row(2, "empty Polygon (9 bytes), four NaN members", empty_polygon_wkb(), Gm::ProtectedEmpty),
            ],
            ctrl: poly_ctrl,
            declared: "Polygon",
        },
        F {
            tag: "E-P",
            path: fpath("p0-file-e-p-point-declared.parquet"),
            rows: vec![
                pt_row(0, "control point", pt.0, pt.1),
                null_struct_row(1, "empty Point EMPTY_POINT_WKB_LE, NULL struct", EMPTY_POINT_WKB_LE.to_vec(), Gm::ProtectedEmpty),
                nan_row(2, "empty Point EMPTY_POINT_WKB_BE, four NaN members", EMPTY_POINT_WKB_BE.to_vec(), Gm::ProtectedEmpty),
            ],
            ctrl: pt_ctrl,
            declared: "Point",
        },
        F {
            tag: "E-MP",
            path: fpath("p0-file-e-mp-multipolygon-declared.parquet"),
            rows: vec![
                sq_row(0, "control 300 m square (a Polygon row)", E0, N0),
                null_struct_row(1, "MultiPolygon of two empty parts (27 bytes), NULL struct", mp_two_empty_parts_wkb(), Gm::ProtectedEmpty),
            ],
            ctrl: poly_ctrl,
            declared: "MultiPolygon",
        },
        F {
            tag: "E-R3",
            path: fpath("p0-file-e-r3-polygon-declared.parquet"),
            rows: vec![
                sq_row(0, "control 300 m square", E0, N0),
                null_struct_row(1, "Polygon of three empty rings (21 bytes), NULL struct", polygon_three_empty_rings_wkb(), Gm::ProtectedEmpty),
            ],
            ctrl: poly_ctrl,
            declared: "Polygon",
        },
        F {
            tag: "E-MPt",
            path: fpath("p0-file-e-mpt-point-declared.parquet"),
            rows: vec![
                pt_row(0, "control point", pt.0, pt.1),
                null_struct_row(1, "MultiPoint holding one empty Point (30 bytes), NULL struct", multipoint_one_empty_point_wkb(), Gm::ProtectedEmpty),
            ],
            ctrl: pt_ctrl,
            declared: "Point",
        },
    ]
}

fn ctrl_areas(c: [f64; 4]) -> Vec<(String, [f64; 4])> {
    vec![
        ("q2 control extent + 500 m".to_string(), [c[0] - 500.0, c[1] - 500.0, c[2] + 500.0, c[3] + 500.0]),
        ("q4 control alone".to_string(), [c[0] - 50.0, c[1] - 50.0, c[2] + 50.0, c[3] + 50.0]),
        ("q6 around origin".to_string(), [-1000.0, -1000.0, 1000.0, 1000.0]),
        ("q9 far from every row".to_string(), [E0 + 50_000.0, N0 + 50_000.0, E0 + 50_500.0, N0 + 50_500.0]),
    ]
}

fn legend(rows: &[CRow]) {
    for r in rows {
        p(format!(
            "  row id={} {} wkb_len={} wkb_hex={} bbox={:?}",
            r.id,
            r.what,
            r.wkb.len(),
            hex(&r.wkb),
            r.bbox
        ));
    }
}

// ---- P0-3's text runs --------------------------------------------------------------------------------

fn run_text(
    conn: &duckdb::Connection,
    path: &Path,
    where_text: &str,
    area: Option<[f64; 4]>,
) -> Result<Vec<u64>, String> {
    let sql = format!("{SELECT_FROM} WHERE {where_text}");
    let mut stmt = conn.prepare(&sql).map_err(|e| format!("prepare: {e}"))?;
    let ps = path.to_str().unwrap();
    let mut rows = match area {
        Some(a) => stmt.query(duckdb::params![ps, a[2], a[0], a[3], a[1]]),
        None => stmt.query(duckdb::params![ps]),
    }
    .map_err(|e| format!("query: {e}"))?;
    let mut out: Vec<u64> = vec![];
    loop {
        match rows.next() {
            Ok(Some(r)) => out.push(r.get::<_, u64>(0).map_err(|e| format!("get: {e}"))?),
            Ok(None) => break,
            Err(e) => return Err(format!("next: {e}")),
        }
    }
    out.sort();
    Ok(out)
}

fn fmt_res(r: &Result<Vec<u64>, String>) -> String {
    match r {
        Ok(v) => format!("ok{v:?}"),
        Err(e) => format!("ERR({e})"),
    }
}

fn meets(b: [f64; 4], a: [f64; 4]) -> bool {
    b[0] <= a[2] && b[2] >= a[0] && b[1] <= a[3] && b[3] >= a[1]
}

fn p03_file(
    conn: &duckdb::Connection,
    tag: &str,
    path: &Path,
    rows: &[CRow],
    areas: &[(String, [f64; 4])],
) {
    p(format!("P0-3 FILE {tag} path={}", path.display()));
    let today = today_text();
    let term = term_text();
    let keep = keep_text();
    for (label, a) in areas {
        let t = run_text(conn, path, &today, Some(*a));
        let m = run_text(conn, path, &term, Some(*a));
        let k = run_text(conn, path, &keep, None);
        p(format!(
            "P0-3 {tag} {label} area={} today={} term={} keep-alone={}",
            area_text(Some(*a)),
            fmt_res(&t),
            fmt_res(&m),
            fmt_res(&k)
        ));
        if let (Ok(t), Ok(m), Ok(k)) = (&t, &m, &k) {
            let mut sound_mismatch = vec![];
            let mut first_decodable_left_out = vec![];
            let mut rule_breaks = vec![];
            let mut keep_keeps_empty = vec![];
            let mut term_not_today = vec![];
            for r in rows {
                let in_t = t.contains(&r.id);
                let in_m = m.contains(&r.id);
                let in_k = k.contains(&r.id);
                if let Bx::Stored(b) = r.bx {
                    if meets(b, *a) != in_m {
                        sound_mismatch.push(r.id);
                    }
                }
                if matches!(r.bx, Bx::First) && r.gm == Gm::Decodable && !in_m {
                    first_decodable_left_out.push(r.id);
                }
                if r.gm == Gm::ProtectedEmpty && in_m && !in_t {
                    rule_breaks.push(r.id);
                }
                if r.gm == Gm::ProtectedEmpty && in_k {
                    keep_keeps_empty.push(r.id);
                }
                if in_m && !in_t {
                    term_not_today.push(r.id);
                }
            }
            p(format!(
                "P0-3 CHECK {tag} {label}: stored-box-rows-where-term-differs-from-box-test={sound_mismatch:?} first-kind-decodable-rows-left-out-by-term={first_decodable_left_out:?} protected-empty-rows-kept-by-term-and-not-by-today={rule_breaks:?} protected-empty-rows-kept-by-keep-alone={keep_keeps_empty:?} rows-in-term-not-in-today={term_not_today:?}"
            ));
        } else {
            p(format!("P0-3 CHECK {tag} {label}: not computed (a text did not run)"));
        }
    }
}

// ---- the serializer -----------------------------------------------------------------------------------

const ADMITTED_OPERATOR_FUNCTIONS: &[&str] = &["+", "-", "*", "/", "~~", "~~*", "!~~", "!~~*"];

/// The campaign's forbidden_in, copied: counts what P3 forbids.
fn forbidden_in(v: &Value, params: &mut usize, out: &mut Vec<String>) {
    match v {
        Value::Object(m) => {
            let class = m.get("class").and_then(Value::as_str).unwrap_or("");
            let ty = m.get("type").and_then(Value::as_str).unwrap_or("");
            match class {
                "FUNCTION" => {
                    let name = m.get("function_name").and_then(Value::as_str).unwrap_or("?");
                    let is_op = m.get("is_operator").and_then(Value::as_bool).unwrap_or(false);
                    if !(is_op && ADMITTED_OPERATOR_FUNCTIONS.contains(&name)) {
                        out.push(format!("function `{name}` (is_operator={is_op})"));
                    }
                }
                "SUBQUERY" | "CAST" | "LAMBDA" | "STAR" | "COLLATE" | "CASE" | "WINDOW" => {
                    out.push(format!("node class {class}"))
                }
                "PARAMETER" => *params += 1,
                _ => {}
            }
            if matches!(ty, "TABLE_FUNCTION" | "SUBQUERY" | "BASE_TABLE" | "JOIN") {
                out.push(format!("table ref {ty}"));
            }
            for (_, child) in m {
                forbidden_in(child, params, out);
            }
        }
        Value::Array(a) => a.iter().for_each(|c| forbidden_in(c, params, out)),
        _ => {}
    }
}

fn visit(v: &Value, f: &mut dyn FnMut(&serde_json::Map<String, Value>)) {
    match v {
        Value::Object(m) => {
            f(m);
            for (_, c) in m {
                visit(c, f);
            }
        }
        Value::Array(a) => {
            for c in a {
                visit(c, f);
            }
        }
        _ => {}
    }
}

fn serialize_report(conn: &duckdb::Connection, name: &str, where_text: &str) {
    let sql = format!("{SELECT_FROM} WHERE {where_text}");
    let json: Result<String, _> = conn.query_row(
        "SELECT json_serialize_sql(CAST(? AS VARCHAR))",
        [sql.as_str()],
        |r| r.get(0),
    );
    let json = match json {
        Ok(j) => j,
        Err(e) => {
            p(format!("SER {name}: json_serialize_sql FAILED {e}"));
            return;
        }
    };
    let v: Value = match serde_json::from_str(&json) {
        Ok(v) => v,
        Err(e) => {
            p(format!("SER {name}: json parse failed {e}"));
            return;
        }
    };
    p(format!("SER {name}: error={}", v.get("error").unwrap_or(&Value::Null)));
    let w = v["statements"][0]["node"]["where_clause"].clone();
    let mut hist: BTreeMap<String, usize> = BTreeMap::new();
    visit(&w, &mut |m| {
        if let Some(c) = m.get("class").and_then(Value::as_str) {
            let t = m.get("type").and_then(Value::as_str).unwrap_or("");
            *hist.entry(format!("{c}/{t}")).or_default() += 1;
        }
    });
    p(format!("SER {name}: where-clause node classes/types (count): {hist:?}"));
    let mut params = 0usize;
    let mut bad: Vec<String> = vec![];
    forbidden_in(&w, &mut params, &mut bad);
    p(format!(
        "SER {name}: P3 walk over the where clause: parameters={params} forbidden-nodes={bad:?}"
    ));
    let mut consts: Vec<String> = vec![];
    visit(&w, &mut |m| {
        if m.get("class").and_then(Value::as_str) == Some("CONSTANT") {
            consts.push(Value::Object(m.clone()).to_string());
        }
    });
    for c in &consts {
        p(format!("SER {name}: CONSTANT node {c}"));
    }
    let mut geom_cmps: Vec<String> = vec![];
    visit(&w, &mut |m| {
        if m.get("class").and_then(Value::as_str) == Some("COMPARISON") {
            if let Some(left) = m.get("left") {
                if left.get("class").and_then(Value::as_str) == Some("COLUMN_REF")
                    && left.get("column_names") == Some(&serde_json::json!(["geometry"]))
                {
                    geom_cmps.push(Value::Object(m.clone()).to_string());
                }
            }
        }
    });
    for c in &geom_cmps {
        p(format!("SER {name}: comparison on the geometry column {c}"));
    }
}

// ---- the test ------------------------------------------------------------------------------------------

#[test]
fn covering_value_p0() {
    // libtest writes its own banner on the same line; start a fresh line so every P0| line is at column 0.
    println!();
    let _ = files_dir();
    let mut ctx = Ctx { written: vec![], write_failures: 0 };
    p("START covering value P0 on main (form's P0-1, P0-2, P0-3)");
    p(format!("PROFILE debug_assertions={}", cfg!(debug_assertions)));

    // ---- the texts, once, whole ----
    let today = today_text();
    let keep = keep_text();
    let term = term_text();
    p(format!("TEXT today's clause (the plain arm), whole: {today}"));
    p(format!("TEXT the keep-disjunct (second branch), whole: {keep}"));
    p(format!("TEXT the term (map entries, no predicate), whole: {term}"));
    p(format!(
        "TEXT f64::MAX rendered by {{:e}} = {} ; EMPTY_POINT_WKB_LE literal = {} ; EMPTY_POINT_WKB_BE literal = {} ; MIN_DECODABLE_WKB_BYTES = {}",
        format!("{:e}", f64::MAX),
        blob_literal(&EMPTY_POINT_WKB_LE),
        blob_literal(&EMPTY_POINT_WKB_BE),
        MIN_DECODABLE_WKB_BYTES
    ));
    // The form's own text of the term, read from the committed form, with the placeholders substituted.
    let form_path = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join(
        "../governance/forms/engine/COVERING-VALUE-FAULT-ROWS-LEFT-OUT-OF-A-QUERY-WITH-AN-AREA-FULL-PREREGISTRATION.md",
    );
    match std::fs::read_to_string(&form_path) {
        Ok(form) => {
            let marker = "WHERE (<predicate verbatim>) AND ";
            let line = form.lines().find(|l| l.starts_with(marker));
            match line {
                Some(l) => {
                    let tmpl = &l[marker.len()..];
                    let rendered = tmpl
                        .replace("{xmin}", XMIN)
                        .replace("{xmax}", XMAX)
                        .replace("{ymin}", YMIN)
                        .replace("{ymax}", YMAX)
                        .replace("{geom}", GEOM);
                    p(format!(
                        "TEXT the term as built equals the form's section 2.2 text with the placeholders filled: {} (built {} bytes, form {} bytes)",
                        rendered == term,
                        term.len(),
                        rendered.len()
                    ));
                }
                None => p("TEXT the form's term line was not found"),
            }
        }
        Err(e) => p(format!("TEXT could not read the form: {e}")),
    }

    let conn = configured_connection().expect("conn");

    // ---- P0-1 ----
    p("P0-1 START");
    {
        let r: Result<(f64, f64, String), _> = conn.query_row(
            &format!(
                "SELECT {hi}, -{hi}, CAST(typeof({hi}) AS VARCHAR)",
                hi = format!("{:e}", f64::MAX)
            ),
            [],
            |r| Ok((r.get(0)?, r.get(1)?, r.get(2)?)),
        );
        match r {
            Ok((hi, lo, ty)) => p(format!(
                "P0-1 numeric constants read back: hi={hi:e} equals f64::MAX={} ; lo={lo:e} equals -f64::MAX={} ; DuckDB type of the literal={ty}",
                hi == f64::MAX,
                lo == -f64::MAX
            )),
            Err(e) => p(format!("P0-1 numeric constants read back FAILED: {e}")),
        }
    }
    let p01_areas = |c: [f64; 4]| -> Vec<(String, [f64; 4])> {
        vec![
            ("q2 all rows + 500 m".to_string(), [E0 - 500.0, N0 - 500.0, E0 + 3000.0 + S + 500.0, N0 + S + 500.0]),
            ("q4 control alone".to_string(), [c[0] - 50.0, c[1] - 50.0, c[2] + 50.0, c[3] + 50.0]),
            ("q9 far from every row (matches none)".to_string(), [E0 + 50_000.0, N0 + 50_000.0, E0 + 50_500.0, N0 + 50_500.0]),
        ]
    };
    let leaf_rows = || -> Vec<CRow> {
        let mut inv = sq_row(3, "inverted box (xmin > xmax)", E0 + 3000.0, N0);
        inv.bbox = Some([Some(E0 + 3000.0 + S), Some(N0), Some(E0 + 3000.0), Some(N0 + S)]);
        inv.bx = Bx::First;
        let mut ns = sq_row(2, "NULL struct", E0 + 2000.0, N0);
        ns.bbox = None;
        ns.bx = Bx::First;
        vec![
            sq_row(0, "control", E0, N0),
            sq_row(1, "sound second row", E0 + 1000.0, N0),
            ns,
            inv,
        ]
    };
    for leaf in [Leaf::F64, Leaf::F32, Leaf::I32, Leaf::I64, Leaf::Dec183] {
        let name = format!("p0-1-leaf-{leaf:?}.parquet").to_lowercase();
        let path = fpath(&name);
        let rows = leaf_rows();
        let ok = announce(&mut ctx, &format!("P0-1 leaf {leaf:?}"), &path, write_cov_file(&path, &rows, "Polygon", leaf, GeomCol::Binary));
        if ok {
            dump_stored(&path);
            p03_file_p01(&conn, &format!("leaf {leaf:?}"), &path, &p01_areas([E0, N0, E0 + S, N0 + S]));
        }
    }
    for gcol in [GeomCol::Binary, GeomCol::LargeBinary, GeomCol::BinaryView] {
        let name = format!("p0-1-geom-{gcol:?}.parquet").to_lowercase();
        let path = fpath(&name);
        let rows = vec![sq_row(0, "control", E0, N0), sq_row(1, "sound second row", E0 + 1000.0, N0)];
        let ok = announce(&mut ctx, &format!("P0-1 geometry column {gcol:?}"), &path, write_cov_file(&path, &rows, "Polygon", Leaf::F64, gcol));
        if ok {
            dump_stored(&path);
            p03_file_p01(&conn, &format!("geometry column {gcol:?}"), &path, &p01_areas([E0, N0, E0 + S, N0 + S]));
        }
    }
    p("P0-1 END");

    // ---- P0-2 ----
    p("P0-2 START");
    let files = p02_files();
    for f in &files {
        let ok = announce(&mut ctx, &format!("P0-2 {}", f.tag), &f.path, write_cov_file(&f.path, &f.rows, f.declared, Leaf::F64, GeomCol::Binary));
        p(format!("P0-2 FILE {} declared geometry_types=[{}]", f.tag, f.declared));
        legend(&f.rows);
        if !ok {
            continue;
        }
        dump_stored(&f.path);
        if let Some(ds) = open_report(&f.path) {
            stream_run(&ds, "first-look (ViewportQuery::all, limit 10000)", None, Some(10_000));
            for (label, a) in ctrl_areas(f.ctrl) {
                stream_run(&ds, &label, Some(a), None);
            }
        }
    }
    p("P0-2 END");

    // ---- P0-3 ----
    p("P0-3 START");
    // the probe's three files, again, by the probe's own writers
    let pb = fpath("file-b-fixture-rows-with-bounds.parquet");
    let rb = write_b(&pb);
    announce(&mut ctx, "P0-3 B (probe writer)", &pb, Ok(()));
    let pa = fpath("file-a-nullable-covering.parquet");
    let ra = write_a(&pa);
    announce(&mut ctx, "P0-3 A (probe writer)", &pa, Ok(()));
    let pn = fpath("file-n-nan-member.parquet");
    let rn = write_n(&pn);
    announce(&mut ctx, "P0-3 N (probe writer)", &pn, rn.as_ref().map(|_| ()).map_err(|e| e.clone()));
    p("P0-3 probe's recorded sha256 for comparison: B=3e634fb00b3684273bb35f6ef6a98fdf6baf9926b64388bda47b39c201131a3a A=de9ce22a3b284544b3fe5904261dfd630abf6e75170b77d213980621fd986002 N=cb898e73623bba7c0b2ef90346aed64b8536c5a13b40f2b3771635ebbacc66cd");

    let probe_areas = |rows: &[Row]| -> Vec<(String, [f64; 4])> {
        let ext = [
            rows.iter().map(|r| r.rect[0]).fold(f64::INFINITY, f64::min),
            rows.iter().map(|r| r.rect[1]).fold(f64::INFINITY, f64::min),
            rows.iter().map(|r| r.rect[2]).fold(f64::NEG_INFINITY, f64::max),
            rows.iter().map(|r| r.rect[3]).fold(f64::NEG_INFINITY, f64::max),
        ];
        let mut out = vec![(
            "q2 whole-extent+margin".to_string(),
            [ext[0] - 500.0, ext[1] - 500.0, ext[2] + 500.0, ext[3] + 500.0],
        )];
        for r in rows.iter().filter(|r| r.damaged) {
            let x = r.rect;
            if r.inward.is_some() {
                out.push((format!("q3 margin-only id={}", r.id), [x[0] + 20.0, x[1] + 20.0, x[0] + 80.0, x[1] + 80.0]));
                out.push((format!("q7 inside-stored-box id={}", r.id), [x[0] + 120.0, x[1] + 120.0, x[0] + 180.0, x[1] + 180.0]));
            } else {
                out.push((format!("q3 cut id={} ({})", r.id, r.what), [x[0] + 100.0, x[1] + 100.0, x[0] + 200.0, x[1] + 200.0]));
            }
            out.push((format!("q5 contains-row id={} ({})", r.id, r.what), [x[0] - 50.0, x[1] - 50.0, x[2] + 50.0, x[3] + 50.0]));
        }
        let c = &rows[0];
        out.push(("q4 control-only".to_string(), [c.rect[0] - 50.0, c.rect[1] - 50.0, c.rect[2] + 50.0, c.rect[3] + 50.0]));
        out.push(("q6 around-origin".to_string(), [-1000.0, -1000.0, 1000.0, 1000.0]));
        out.push(("q9 far from every row".to_string(), [E0 + 50_000.0, N0 + 50_000.0, E0 + 50_500.0, N0 + 50_500.0]));
        out
    };

    // the form's rows of A, B and N, classified by hand from the probe's legend
    let b_rows: Vec<CRow> = {
        let rs = rows_b();
        let mut out = vec![];
        for (r, b) in &rs {
            let first = r.swapped_x;
            out.push(CRow {
                id: r.id,
                what: r.what.to_string(),
                wkb: vec![],
                bbox: Some([Some(b[0]), Some(b[1]), Some(b[2]), Some(b[3])]),
                bx: if first { Bx::First } else { Bx::Stored(*b) },
                gm: Gm::Decodable,
            });
        }
        out
    };
    let a_rows: Vec<CRow> = vec![
        CRow { id: 0, what: "control".into(), wkb: vec![], bbox: None, bx: Bx::Stored(ra[0].rect), gm: Gm::Decodable },
        CRow { id: 1, what: "struct-NULL".into(), wkb: vec![], bbox: None, bx: Bx::First, gm: Gm::Decodable },
        CRow { id: 2, what: "xmin-member-NULL".into(), wkb: vec![], bbox: None, bx: Bx::First, gm: Gm::Decodable },
    ];
    let n_rows: Vec<CRow> = match &rn {
        Ok(r) => vec![
            CRow { id: 0, what: "control".into(), wkb: vec![], bbox: None, bx: Bx::Stored(r[0].rect), gm: Gm::Decodable },
            CRow { id: 1, what: "xmin-NaN".into(), wkb: vec![], bbox: None, bx: Bx::First, gm: Gm::Decodable },
        ],
        Err(_) => vec![],
    };

    for (tag, path) in [("B", &pb), ("A", &pa), ("N", &pn)] {
        p(format!("FILE-DUMP {tag} path={}", path.display()));
        dump_stored(path);
    }

    let e_file = &files[0];
    let ep_file = &files[1];
    p03_file(&conn, "E", &e_file.path, &e_file.rows, &ctrl_areas(e_file.ctrl));
    p03_file(&conn, "E-P", &ep_file.path, &ep_file.rows, &ctrl_areas(ep_file.ctrl));
    p03_file(&conn, "A", &pa, &a_rows, &probe_areas(&ra));
    p03_file(&conn, "B", &pb, &b_rows, &probe_areas(&rb));
    if let Ok(r) = &rn {
        p03_file(&conn, "N", &pn, &n_rows, &probe_areas(r));
    }

    // H-4: a string literal written with \x escapes, compared with a BLOB column, byte for byte
    for (nm, lit) in [
        ("EMPTY_POINT_WKB_LE", blob_literal(&EMPTY_POINT_WKB_LE)),
        ("EMPTY_POINT_WKB_BE", blob_literal(&EMPTY_POINT_WKB_BE)),
    ] {
        let w = format!("{GEOM} = {lit}");
        let r = run_text(&conn, &ep_file.path, &w, None);
        p(format!("P0-3 H-4 E-P rows whose geometry equals the {nm} literal (WHERE {w}): {}", fmt_res(&r)));
    }

    // json_serialize_sql of the term
    serialize_report(&conn, "term", &term_text());
    serialize_report(&conn, "today's clause", &today_text());
    p("P0-3 END");
    p(format!(
        "FILES-WRITTEN count={} write_failures={}",
        ctx.written.len(),
        ctx.write_failures
    ));
    p("DONE");
    assert_eq!(ctx.write_failures, 0, "a file was not written");
    assert!(ctx.written.iter().all(|f| f.exists()), "a written file is gone");
}

/// P0-1's per-file run: today's clause, the term and the keep-disjunct alone, on three areas.
fn p03_file_p01(conn: &duckdb::Connection, tag: &str, path: &Path, areas: &[(String, [f64; 4])]) {
    let today = today_text();
    let term = term_text();
    let keep = keep_text();
    for (label, a) in areas {
        let t = run_text(conn, path, &today, Some(*a));
        let m = run_text(conn, path, &term, Some(*a));
        let k = run_text(conn, path, &keep, None);
        p(format!(
            "P0-1 {tag} {label} area={} today's clause binds and runs: {} ; term binds and runs: {} ; keep-alone: {}",
            area_text(Some(*a)),
            fmt_res(&t),
            fmt_res(&m),
            fmt_res(&k)
        ));
    }
}

// ---- R0 (ignored tests, run by name) --------------------------------------------------------------------

const FEATURES: usize = 100_000;
const AVG_VERTICES: usize = 100;
const HOLE_EVERY: usize = 7;
const SEED: u64 = 0x5EED_2056_0000_0007;
const CHUNK: usize = 8_192;
const ROW_GROUP_ROWS: usize = 8_192;
const CELL_M: f64 = 40.0;
const S_BYTES: u64 = 151_629_665;
const S_SHA_PREFIX: &str = "fe61e704fcc01d40";
const R0_TRIALS: usize = 7;

fn s_candidates() -> Vec<PathBuf> {
    vec![
        PathBuf::from(env!("CARGO_MANIFEST_DIR"))
            .join("../target/slice-evidence/first-batch/parcels-145mb.parquet"),
        fpath("parcels-145mb.parquet"),
    ]
}

fn s_path() -> Option<PathBuf> {
    s_candidates().into_iter().find(|c| c.exists())
}

fn edge(cols: f64, divisor: usize) -> f64 {
    ((cols as usize / divisor) as f64) * CELL_M + CELL_M / 2.0
}

fn r0_bbox(view: &str) -> Bbox {
    let cols = (FEATURES as f64).sqrt().ceil();
    let (e, n) = (2_600_000.0, 1_200_000.0);
    match view {
        "near-quarter" => Bbox { xmin: e, ymin: n, xmax: e + edge(cols, 2), ymax: n + edge(cols, 2) },
        "1-64" => Bbox { xmin: e, ymin: n, xmax: e + edge(cols, 8), ymax: n + edge(cols, 8) },
        other => panic!("unknown view {other}"),
    }
}

/// The scale pass's read-volume instrument: this process's read bytes (GetProcessIoCounters).
#[cfg(windows)]
fn io_read_bytes() -> Option<u64> {
    #[repr(C)]
    #[derive(Default)]
    struct IoCounters {
        read_ops: u64,
        write_ops: u64,
        other_ops: u64,
        read_bytes: u64,
        write_bytes: u64,
        other_bytes: u64,
    }
    extern "system" {
        fn GetCurrentProcess() -> isize;
        fn GetProcessIoCounters(h: isize, c: *mut IoCounters) -> i32;
    }
    let mut c = IoCounters::default();
    let ok = unsafe { GetProcessIoCounters(GetCurrentProcess(), &mut c) };
    (ok != 0).then_some(c.read_bytes)
}

#[cfg(not(windows))]
fn io_read_bytes() -> Option<u64> {
    None
}

/// Writes the S raster file with the scale pass's own writer and spec (first_batch_factorial.rs, spec_s).
#[test]
#[ignore]
fn r0_write_s() {
    println!();
    files_dir();
    let path = fpath("parcels-145mb.parquet");
    if path.exists() {
        p(format!("R0-S refuses to overwrite {}", path.display()));
        return;
    }
    let spec = FixtureSpec {
        features: FEATURES,
        avg_vertices: AVG_VERTICES,
        hole_every: HOLE_EVERY,
        seed: SEED,
        chunk: CHUNK,
        row_group_rows: ROW_GROUP_ROWS,
        license: LicenseMode::DeclaredBySource,
        ..Default::default()
    };
    let t = Instant::now();
    let facts = write_geoparquet(&path, &spec).expect("generate S");
    let size = std::fs::metadata(&path).unwrap().len();
    p(format!(
        "R0-S wrote {} features={} facts.bytes={} size={} sha256={} elapsed_ms={:.0} (the table: bytes {S_BYTES}, sha256 prefix {S_SHA_PREFIX})",
        path.display(),
        facts.features,
        facts.bytes,
        size,
        sha256_file(&path),
        t.elapsed().as_secs_f64() * 1000.0
    ));
    p("R0-S DONE");
}

/// One trial in its own process. The driver sets COVP0_R0_CELL to "<view>|<text>".
#[test]
#[ignore]
fn r0_trial_child() {
    let Ok(cell) = std::env::var("COVP0_R0_CELL") else {
        return;
    };
    println!();
    let (view, text) = cell.split_once('|').expect("cell");
    let path = s_path().expect("S file");
    let io0 = io_read_bytes();
    let t_open = Instant::now();
    let ds = Dataset::open(&path).expect("open S");
    let open_ms = t_open.elapsed().as_secs_f64() * 1000.0;
    let io_q0 = io_read_bytes();
    let a = r0_bbox(view);
    let conn = configured_connection().expect("conn");
    let where_text = match text {
        "today" => today_text(),
        "term" => term_text(),
        other => panic!("unknown text {other}"),
    };
    let sql = format!("{SELECT_FROM} WHERE {where_text}");
    let ps = path.to_str().unwrap().to_string();
    let t0 = Instant::now();
    let mut stmt = conn.prepare(&sql).expect("prepare");
    let (xmax, xmin, ymax, ymin) = (a.xmax, a.xmin, a.ymax, a.ymin);
    let params: Vec<&dyn duckdb::ToSql> = vec![&ps, &xmax, &xmin, &ymax, &ymin];
    let mut stream = stmt.stream_arrow(params.as_slice()).expect("stream_arrow");
    let mut rows = 0u64;
    let mut batches = 0u64;
    let mut first_ms = f64::NAN;
    while let Some(b) = stream.next() {
        if first_ms.is_nan() {
            first_ms = t0.elapsed().as_secs_f64() * 1000.0;
        }
        rows += b.num_rows() as u64;
        batches += 1;
    }
    let drain_ms = t0.elapsed().as_secs_f64() * 1000.0;
    let io1 = io_read_bytes();
    let whole = io1.zip(io0).map(|(x, y)| x.saturating_sub(y));
    let query = io1.zip(io_q0).map(|(x, y)| x.saturating_sub(y));
    println!(
        "P0|R0TRIAL|view={view} text={text} rows={rows} batches={batches} open_ms={open_ms:.1} first_batch_ms={first_ms:.1} drain_ms={drain_ms:.1} read_bytes_whole_trial={whole:?} read_bytes_after_open={query:?} covering={:?}",
        ds.covering()
    );
}

/// R0: 2 views x 2 texts x R0_TRIALS trials, one process per trial, interleaved by a pure function.
#[test]
#[ignore]
fn r0_driver() {
    println!();
    p("R0 START");
    p(format!("TEXT R0 today's clause, whole: {}", today_text()));
    p(format!("TEXT R0 the term, whole: {}", term_text()));
    p(format!("TEXT R0 SELECT list and FROM (build_sql's, native identity, no projection): {SELECT_FROM}"));
    for c in s_candidates() {
        p(format!("R0 S candidate path {} exists={}", c.display(), c.exists()));
    }
    let Some(path) = s_path() else {
        p("R0 REFUSED: the S file is not on the machine at either candidate path");
        return;
    };
    let size = std::fs::metadata(&path).unwrap().len();
    let sha = sha256_file(&path);
    p(format!(
        "R0 S file {} size={size} sha256={sha} (the table: bytes {S_BYTES}, sha256 prefix {S_SHA_PREFIX}); drive={}",
        path.display(),
        path.to_str().unwrap().chars().next().unwrap_or('?')
    ));
    if size != S_BYTES || !sha.starts_with(S_SHA_PREFIX) {
        p("R0 REFUSED: the S file's size or sha256 differs from the table");
        return;
    }
    let exe = std::env::current_exe().expect("current_exe");
    let mut order: Vec<(usize, &str, &str)> = vec![];
    for rep in 0..R0_TRIALS {
        for view in ["near-quarter", "1-64"] {
            let texts = if rep % 2 == 0 { ["today", "term"] } else { ["term", "today"] };
            for t in texts {
                order.push((rep, view, t));
            }
        }
    }
    let mut results: BTreeMap<(String, String), Vec<(u64, Option<u64>)>> = BTreeMap::new();
    for (rep, view, text) in order {
        let out = std::process::Command::new(&exe)
            .args(["--ignored", "--exact", "r0_trial_child", "--nocapture", "--test-threads=1"])
            .env("COVP0_R0_CELL", format!("{view}|{text}"))
            .output()
            .expect("spawn trial");
        let so = String::from_utf8_lossy(&out.stdout).to_string();
        let se = String::from_utf8_lossy(&out.stderr).to_string();
        match so.find("P0|R0TRIAL|") {
            Some(i) => {
                let line = so[i..].lines().next().unwrap_or("").to_string();
                p(format!("R0 rep={rep} {}", &line["P0|".len()..]));
                // pull the whole-trial read volume and rows
                let grab = |key: &str| -> Option<String> {
                    let k = format!("{key}=");
                    let j = line.find(&k)? + k.len();
                    Some(line[j..].split(' ').next()?.to_string())
                };
                let rows: u64 = grab("rows").and_then(|s| s.parse().ok()).unwrap_or(0);
                let whole: Option<u64> = grab("read_bytes_whole_trial")
                    .and_then(|s| s.trim_start_matches("Some(").trim_end_matches(')').parse().ok());
                results.entry((view.to_string(), text.to_string())).or_default().push((rows, whole));
            }
            None => {
                p(format!(
                    "R0 rep={rep} view={view} text={text} NO TRIAL LINE: status={:?} stdout_tail={} stderr_tail={}",
                    out.status,
                    so.chars().rev().take(300).collect::<String>().chars().rev().collect::<String>(),
                    se.chars().rev().take(300).collect::<String>().chars().rev().collect::<String>()
                ));
            }
        }
    }
    p("R0 SUMMARY (read volume is the scale pass's whole-trial counter; drain times above are not R6's measure)");
    p("R0 the table's baseline for ScanOnly on S, for reference: near quarter 78,579,653 (51.8 %), 1/64 22,444,625 (14.8 %); rows 25,281 and 1,600");
    let mut share: BTreeMap<(String, String), Option<f64>> = BTreeMap::new();
    for ((view, text), v) in &results {
        let mut distinct: Vec<Option<u64>> = v.iter().map(|x| x.1).collect();
        distinct.sort();
        distinct.dedup();
        let rows: Vec<u64> = v.iter().map(|x| x.0).collect();
        let s = v.first().and_then(|x| x.1).map(|b| 100.0 * b as f64 / size as f64);
        share.insert((view.clone(), text.clone()), s);
        p(format!(
            "R0 SUMMARY view={view} text={text} trials={} distinct-read-volumes={distinct:?} share-of-file-pct={} rows-per-trial={rows:?}",
            v.len(),
            s.map(|x| format!("{x:.2}")).unwrap_or_else(|| "n/a".into())
        ));
    }
    for view in ["near-quarter", "1-64"] {
        let t = share.get(&(view.to_string(), "today".to_string())).copied().flatten();
        let m = share.get(&(view.to_string(), "term".to_string())).copied().flatten();
        match (t, m) {
            (Some(t), Some(m)) => p(format!(
                "R0 SUMMARY view={view} today={t:.2} % term={m:.2} % difference={:.2} points (bound: 5 points)",
                m - t
            )),
            _ => p(format!("R0 SUMMARY view={view} difference not computed")),
        }
    }
    p("R0 DONE");
}
````

## 10. Every `P0|` line of the run, verbatim (344 lines; the full log is at D:/wt-data/covp0-1216/w/w-02-run.log, sha256 above; hash of this block's source lines is in section 0)

````
P0|START covering value P0 on main (form's P0-1, P0-2, P0-3)
P0|PROFILE debug_assertions=true
P0|TEXT today's clause (the plain arm), whole: "bbox"."xmin" <= ? AND "bbox"."xmax" >= ? AND "bbox"."ymin" <= ? AND "bbox"."ymax" >= ?
P0|TEXT the keep-disjunct (second branch), whole: ("geometry" IS NOT NULL AND octet_length("geometry") >= 21 AND "geometry" <> '\x01\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\xF8\x7F\x00\x00\x00\x00\x00\x00\xF8\x7F' AND "geometry" <> '\x00\x00\x00\x00\x01\x7F\xF8\x00\x00\x00\x00\x00\x00\x7F\xF8\x00\x00\x00\x00\x00\x00' AND ("bbox"."xmin" IS NULL OR "bbox"."ymin" IS NULL OR "bbox"."xmax" IS NULL OR "bbox"."ymax" IS NULL OR NOT ("bbox"."xmin" >= -1.7976931348623157e308 AND "bbox"."xmin" <= "bbox"."xmax" AND "bbox"."xmax" <= 1.7976931348623157e308 AND "bbox"."ymin" >= -1.7976931348623157e308 AND "bbox"."ymin" <= "bbox"."ymax" AND "bbox"."ymax" <= 1.7976931348623157e308)))
P0|TEXT the term (map entries, no predicate), whole: (("bbox"."xmin" <= ? AND "bbox"."xmax" >= ? AND "bbox"."ymin" <= ? AND "bbox"."ymax" >= ?) OR ("geometry" IS NOT NULL AND octet_length("geometry") >= 21 AND "geometry" <> '\x01\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\xF8\x7F\x00\x00\x00\x00\x00\x00\xF8\x7F' AND "geometry" <> '\x00\x00\x00\x00\x01\x7F\xF8\x00\x00\x00\x00\x00\x00\x7F\xF8\x00\x00\x00\x00\x00\x00' AND ("bbox"."xmin" IS NULL OR "bbox"."ymin" IS NULL OR "bbox"."xmax" IS NULL OR "bbox"."ymax" IS NULL OR NOT ("bbox"."xmin" >= -1.7976931348623157e308 AND "bbox"."xmin" <= "bbox"."xmax" AND "bbox"."xmax" <= 1.7976931348623157e308 AND "bbox"."ymin" >= -1.7976931348623157e308 AND "bbox"."ymin" <= "bbox"."ymax" AND "bbox"."ymax" <= 1.7976931348623157e308))))
P0|TEXT f64::MAX rendered by {:e} = 1.7976931348623157e308 ; EMPTY_POINT_WKB_LE literal = '\x01\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\xF8\x7F\x00\x00\x00\x00\x00\x00\xF8\x7F' ; EMPTY_POINT_WKB_BE literal = '\x00\x00\x00\x00\x01\x7F\xF8\x00\x00\x00\x00\x00\x00\x7F\xF8\x00\x00\x00\x00\x00\x00' ; MIN_DECODABLE_WKB_BYTES = 21
P0|TEXT the term as built equals the form's section 2.2 text with the placeholders filled: true (built 720 bytes, form 720 bytes)
P0|P0-1 START
P0|P0-1 numeric constants read back: hi=1.7976931348623157e308 equals f64::MAX=true ; lo=-1.7976931348623157e308 equals -f64::MAX=true ; DuckDB type of the literal=DOUBLE
P0|FILE P0-1 leaf F64 path=D:/wt-data/covp0-1216/files/p0-1-leaf-f64.parquet size=5116 sha256=d9a9bb3e6734985d8506a2f8664b68a8ba1b8be553e737fd8605420454b46011
P0|  stored id=0 struct_is_null=false xmin=2600000.0 ymin=1200000.0 xmax=2600300.0 ymax=1200300.0
P0|  stored id=1 struct_is_null=false xmin=2601000.0 ymin=1200000.0 xmax=2601300.0 ymax=1200300.0
P0|  stored id=2 struct_is_null=true xmin=NULL ymin=NULL xmax=NULL ymax=NULL
P0|  stored id=3 struct_is_null=false xmin=2603300.0 ymin=1200000.0 xmax=2603000.0 ymax=1200300.0
P0|  stored-geom id=0 octet_length=Some(93) hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241
P0|  stored-geom id=1 octet_length=Some(93) hex=010300000001000000050000000000000014D8434100000000804F324100000000AAD8434100000000804F324100000000AAD8434100000000AC5032410000000014D8434100000000AC5032410000000014D8434100000000804F3241
P0|  stored-geom id=2 octet_length=Some(93) hex=010300000001000000050000000000000008DA434100000000804F3241000000009EDA434100000000804F3241000000009EDA434100000000AC5032410000000008DA434100000000AC5032410000000008DA434100000000804F3241
P0|  stored-geom id=3 octet_length=Some(93) hex=0103000000010000000500000000000000FCDB434100000000804F32410000000092DC434100000000804F32410000000092DC434100000000AC50324100000000FCDB434100000000AC50324100000000FCDB434100000000804F3241
P0|P0-1 leaf F64 q2 all rows + 500 m area=[2599500, 1199500, 2603800, 1200800] today's clause binds and runs: ok[0, 1, 3] ; term binds and runs: ok[0, 1, 2, 3] ; keep-alone: ok[2, 3]
P0|P0-1 leaf F64 q4 control alone area=[2599950, 1199950, 2600350, 1200350] today's clause binds and runs: ok[0] ; term binds and runs: ok[0, 2, 3] ; keep-alone: ok[2, 3]
P0|P0-1 leaf F64 q9 far from every row (matches none) area=[2650000, 1250000, 2650500, 1250500] today's clause binds and runs: ok[] ; term binds and runs: ok[2, 3] ; keep-alone: ok[2, 3]
P0|FILE P0-1 leaf F32 path=D:/wt-data/covp0-1216/files/p0-1-leaf-f32.parquet size=4984 sha256=829c8d3b7b4b579edb6f22d12fca42299d737de6fb8a2522aec26719833f15da
P0|  stored id=0 struct_is_null=false xmin=2600000.0 ymin=1200000.0 xmax=2600300.0 ymax=1200300.0
P0|  stored id=1 struct_is_null=false xmin=2601000.0 ymin=1200000.0 xmax=2601300.0 ymax=1200300.0
P0|  stored id=2 struct_is_null=true xmin=NULL ymin=NULL xmax=NULL ymax=NULL
P0|  stored id=3 struct_is_null=false xmin=2603300.0 ymin=1200000.0 xmax=2603000.0 ymax=1200300.0
P0|  stored-geom id=0 octet_length=Some(93) hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241
P0|  stored-geom id=1 octet_length=Some(93) hex=010300000001000000050000000000000014D8434100000000804F324100000000AAD8434100000000804F324100000000AAD8434100000000AC5032410000000014D8434100000000AC5032410000000014D8434100000000804F3241
P0|  stored-geom id=2 octet_length=Some(93) hex=010300000001000000050000000000000008DA434100000000804F3241000000009EDA434100000000804F3241000000009EDA434100000000AC5032410000000008DA434100000000AC5032410000000008DA434100000000804F3241
P0|  stored-geom id=3 octet_length=Some(93) hex=0103000000010000000500000000000000FCDB434100000000804F32410000000092DC434100000000804F32410000000092DC434100000000AC50324100000000FCDB434100000000AC50324100000000FCDB434100000000804F3241
P0|P0-1 leaf F32 q2 all rows + 500 m area=[2599500, 1199500, 2603800, 1200800] today's clause binds and runs: ok[0, 1, 3] ; term binds and runs: ok[0, 1, 2, 3] ; keep-alone: ok[2, 3]
P0|P0-1 leaf F32 q4 control alone area=[2599950, 1199950, 2600350, 1200350] today's clause binds and runs: ok[0] ; term binds and runs: ok[0, 2, 3] ; keep-alone: ok[2, 3]
P0|P0-1 leaf F32 q9 far from every row (matches none) area=[2650000, 1250000, 2650500, 1250500] today's clause binds and runs: ok[] ; term binds and runs: ok[2, 3] ; keep-alone: ok[2, 3]
P0|FILE P0-1 leaf I32 path=D:/wt-data/covp0-1216/files/p0-1-leaf-i32.parquet size=4984 sha256=69fcc603ddea2c48576201612db65a4dffb17db5bda18443d302a4a20122c3d4
P0|  stored id=0 struct_is_null=false xmin=2600000 ymin=1200000 xmax=2600300 ymax=1200300
P0|  stored id=1 struct_is_null=false xmin=2601000 ymin=1200000 xmax=2601300 ymax=1200300
P0|  stored id=2 struct_is_null=true xmin=NULL ymin=NULL xmax=NULL ymax=NULL
P0|  stored id=3 struct_is_null=false xmin=2603300 ymin=1200000 xmax=2603000 ymax=1200300
P0|  stored-geom id=0 octet_length=Some(93) hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241
P0|  stored-geom id=1 octet_length=Some(93) hex=010300000001000000050000000000000014D8434100000000804F324100000000AAD8434100000000804F324100000000AAD8434100000000AC5032410000000014D8434100000000AC5032410000000014D8434100000000804F3241
P0|  stored-geom id=2 octet_length=Some(93) hex=010300000001000000050000000000000008DA434100000000804F3241000000009EDA434100000000804F3241000000009EDA434100000000AC5032410000000008DA434100000000AC5032410000000008DA434100000000804F3241
P0|  stored-geom id=3 octet_length=Some(93) hex=0103000000010000000500000000000000FCDB434100000000804F32410000000092DC434100000000804F32410000000092DC434100000000AC50324100000000FCDB434100000000AC50324100000000FCDB434100000000804F3241
P0|P0-1 leaf I32 q2 all rows + 500 m area=[2599500, 1199500, 2603800, 1200800] today's clause binds and runs: ok[0, 1, 3] ; term binds and runs: ok[0, 1, 2, 3] ; keep-alone: ok[2, 3]
P0|P0-1 leaf I32 q4 control alone area=[2599950, 1199950, 2600350, 1200350] today's clause binds and runs: ok[0] ; term binds and runs: ok[0, 2, 3] ; keep-alone: ok[2, 3]
P0|P0-1 leaf I32 q9 far from every row (matches none) area=[2650000, 1250000, 2650500, 1250500] today's clause binds and runs: ok[] ; term binds and runs: ok[2, 3] ; keep-alone: ok[2, 3]
P0|FILE P0-1 leaf I64 path=D:/wt-data/covp0-1216/files/p0-1-leaf-i64.parquet size=5116 sha256=fc5efdf3dfaacd9d464708b291adf4aeb3f0cf45ccf6a4c0530ffcb76b92a507
P0|  stored id=0 struct_is_null=false xmin=2600000 ymin=1200000 xmax=2600300 ymax=1200300
P0|  stored id=1 struct_is_null=false xmin=2601000 ymin=1200000 xmax=2601300 ymax=1200300
P0|  stored id=2 struct_is_null=true xmin=NULL ymin=NULL xmax=NULL ymax=NULL
P0|  stored id=3 struct_is_null=false xmin=2603300 ymin=1200000 xmax=2603000 ymax=1200300
P0|  stored-geom id=0 octet_length=Some(93) hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241
P0|  stored-geom id=1 octet_length=Some(93) hex=010300000001000000050000000000000014D8434100000000804F324100000000AAD8434100000000804F324100000000AAD8434100000000AC5032410000000014D8434100000000AC5032410000000014D8434100000000804F3241
P0|  stored-geom id=2 octet_length=Some(93) hex=010300000001000000050000000000000008DA434100000000804F3241000000009EDA434100000000804F3241000000009EDA434100000000AC5032410000000008DA434100000000AC5032410000000008DA434100000000804F3241
P0|  stored-geom id=3 octet_length=Some(93) hex=0103000000010000000500000000000000FCDB434100000000804F32410000000092DC434100000000804F32410000000092DC434100000000AC50324100000000FCDB434100000000AC50324100000000FCDB434100000000804F3241
P0|P0-1 leaf I64 q2 all rows + 500 m area=[2599500, 1199500, 2603800, 1200800] today's clause binds and runs: ok[0, 1, 3] ; term binds and runs: ok[0, 1, 2, 3] ; keep-alone: ok[2, 3]
P0|P0-1 leaf I64 q4 control alone area=[2599950, 1199950, 2600350, 1200350] today's clause binds and runs: ok[0] ; term binds and runs: ok[0, 2, 3] ; keep-alone: ok[2, 3]
P0|P0-1 leaf I64 q9 far from every row (matches none) area=[2650000, 1250000, 2650500, 1250500] today's clause binds and runs: ok[] ; term binds and runs: ok[2, 3] ; keep-alone: ok[2, 3]
P0|FILE P0-1 leaf Dec183 path=D:/wt-data/covp0-1216/files/p0-1-leaf-dec183.parquet size=5172 sha256=e2dbc8b6730434d0bb83a6afd90538d041e2c4405b5b418cddbd7d7b1c11def0
P0|  stored id=0 struct_is_null=false xmin=2600000.000 ymin=1200000.000 xmax=2600300.000 ymax=1200300.000
P0|  stored id=1 struct_is_null=false xmin=2601000.000 ymin=1200000.000 xmax=2601300.000 ymax=1200300.000
P0|  stored id=2 struct_is_null=true xmin=NULL ymin=NULL xmax=NULL ymax=NULL
P0|  stored id=3 struct_is_null=false xmin=2603300.000 ymin=1200000.000 xmax=2603000.000 ymax=1200300.000
P0|  stored-geom id=0 octet_length=Some(93) hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241
P0|  stored-geom id=1 octet_length=Some(93) hex=010300000001000000050000000000000014D8434100000000804F324100000000AAD8434100000000804F324100000000AAD8434100000000AC5032410000000014D8434100000000AC5032410000000014D8434100000000804F3241
P0|  stored-geom id=2 octet_length=Some(93) hex=010300000001000000050000000000000008DA434100000000804F3241000000009EDA434100000000804F3241000000009EDA434100000000AC5032410000000008DA434100000000AC5032410000000008DA434100000000804F3241
P0|  stored-geom id=3 octet_length=Some(93) hex=0103000000010000000500000000000000FCDB434100000000804F32410000000092DC434100000000804F32410000000092DC434100000000AC50324100000000FCDB434100000000AC50324100000000FCDB434100000000804F3241
P0|P0-1 leaf Dec183 q2 all rows + 500 m area=[2599500, 1199500, 2603800, 1200800] today's clause binds and runs: ok[0, 1, 3] ; term binds and runs: ok[0, 1, 2, 3] ; keep-alone: ok[2, 3]
P0|P0-1 leaf Dec183 q4 control alone area=[2599950, 1199950, 2600350, 1200350] today's clause binds and runs: ok[0] ; term binds and runs: ok[0, 2, 3] ; keep-alone: ok[2, 3]
P0|P0-1 leaf Dec183 q9 far from every row (matches none) area=[2650000, 1250000, 2650500, 1250500] today's clause binds and runs: ok[] ; term binds and runs: ok[2, 3] ; keep-alone: ok[2, 3]
P0|FILE P0-1 geometry column Binary path=D:/wt-data/covp0-1216/files/p0-1-geom-binary.parquet size=4875 sha256=aa1dd3657ba4653bbbf7fa288a2dfac6f2ce703a40535e08bd7ffce7e2340775
P0|  stored id=0 struct_is_null=false xmin=2600000.0 ymin=1200000.0 xmax=2600300.0 ymax=1200300.0
P0|  stored id=1 struct_is_null=false xmin=2601000.0 ymin=1200000.0 xmax=2601300.0 ymax=1200300.0
P0|  stored-geom id=0 octet_length=Some(93) hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241
P0|  stored-geom id=1 octet_length=Some(93) hex=010300000001000000050000000000000014D8434100000000804F324100000000AAD8434100000000804F324100000000AAD8434100000000AC5032410000000014D8434100000000AC5032410000000014D8434100000000804F3241
P0|P0-1 geometry column Binary q2 all rows + 500 m area=[2599500, 1199500, 2603800, 1200800] today's clause binds and runs: ok[0, 1] ; term binds and runs: ok[0, 1] ; keep-alone: ok[]
P0|P0-1 geometry column Binary q4 control alone area=[2599950, 1199950, 2600350, 1200350] today's clause binds and runs: ok[0] ; term binds and runs: ok[0] ; keep-alone: ok[]
P0|P0-1 geometry column Binary q9 far from every row (matches none) area=[2650000, 1250000, 2650500, 1250500] today's clause binds and runs: ok[] ; term binds and runs: ok[] ; keep-alone: ok[]
P0|FILE P0-1 geometry column LargeBinary path=D:/wt-data/covp0-1216/files/p0-1-geom-largebinary.parquet size=4875 sha256=0e1b2517c7979f529f91c6d3c83cd6d0b085d9c67c76f24cef0c3de8707d502f
P0|  stored id=0 struct_is_null=false xmin=2600000.0 ymin=1200000.0 xmax=2600300.0 ymax=1200300.0
P0|  stored id=1 struct_is_null=false xmin=2601000.0 ymin=1200000.0 xmax=2601300.0 ymax=1200300.0
P0|  stored-geom id=0 octet_length=Some(93) hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241
P0|  stored-geom id=1 octet_length=Some(93) hex=010300000001000000050000000000000014D8434100000000804F324100000000AAD8434100000000804F324100000000AAD8434100000000AC5032410000000014D8434100000000AC5032410000000014D8434100000000804F3241
P0|P0-1 geometry column LargeBinary q2 all rows + 500 m area=[2599500, 1199500, 2603800, 1200800] today's clause binds and runs: ok[0, 1] ; term binds and runs: ok[0, 1] ; keep-alone: ok[]
P0|P0-1 geometry column LargeBinary q4 control alone area=[2599950, 1199950, 2600350, 1200350] today's clause binds and runs: ok[0] ; term binds and runs: ok[0] ; keep-alone: ok[]
P0|P0-1 geometry column LargeBinary q9 far from every row (matches none) area=[2650000, 1250000, 2650500, 1250500] today's clause binds and runs: ok[] ; term binds and runs: ok[] ; keep-alone: ok[]
P0|FILE P0-1 geometry column BinaryView path=D:/wt-data/covp0-1216/files/p0-1-geom-binaryview.parquet size=4875 sha256=f92d6c1f68af3a2a66f745c2b44a67bc3639ef8a6e86f34f4e5d8e0b1a5c94ad
P0|  stored id=0 struct_is_null=false xmin=2600000.0 ymin=1200000.0 xmax=2600300.0 ymax=1200300.0
P0|  stored id=1 struct_is_null=false xmin=2601000.0 ymin=1200000.0 xmax=2601300.0 ymax=1200300.0
P0|  stored-geom id=0 octet_length=Some(93) hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241
P0|  stored-geom id=1 octet_length=Some(93) hex=010300000001000000050000000000000014D8434100000000804F324100000000AAD8434100000000804F324100000000AAD8434100000000AC5032410000000014D8434100000000AC5032410000000014D8434100000000804F3241
P0|P0-1 geometry column BinaryView q2 all rows + 500 m area=[2599500, 1199500, 2603800, 1200800] today's clause binds and runs: ok[0, 1] ; term binds and runs: ok[0, 1] ; keep-alone: ok[]
P0|P0-1 geometry column BinaryView q4 control alone area=[2599950, 1199950, 2600350, 1200350] today's clause binds and runs: ok[0] ; term binds and runs: ok[0] ; keep-alone: ok[]
P0|P0-1 geometry column BinaryView q9 far from every row (matches none) area=[2650000, 1250000, 2650500, 1250500] today's clause binds and runs: ok[] ; term binds and runs: ok[] ; keep-alone: ok[]
P0|P0-1 END
P0|P0-2 START
P0|FILE P0-2 E path=D:/wt-data/covp0-1216/files/p0-file-e-polygon-declared.parquet size=4712 sha256=a3bb24db4aee574c082379fafb99a61b23ab58f998a407fead0ecf5e97ebea43
P0|P0-2 FILE E declared geometry_types=[Polygon]
P0|  row id=0 control 300 m square wkb_len=93 wkb_hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241 bbox=Some([Some(2600000.0), Some(1200000.0), Some(2600300.0), Some(1200300.0)])
P0|  row id=1 empty Polygon (9 bytes), NULL struct wkb_len=9 wkb_hex=010300000000000000 bbox=None
P0|  row id=2 empty Polygon (9 bytes), four NaN members wkb_len=9 wkb_hex=010300000000000000 bbox=Some([Some(NaN), Some(NaN), Some(NaN), Some(NaN)])
P0|  stored id=0 struct_is_null=false xmin=2600000.0 ymin=1200000.0 xmax=2600300.0 ymax=1200300.0
P0|  stored id=1 struct_is_null=true xmin=NULL ymin=NULL xmax=NULL ymax=NULL
P0|  stored id=2 struct_is_null=false xmin=nan ymin=nan xmax=nan ymax=nan
P0|  stored-geom id=0 octet_length=Some(93) hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241
P0|  stored-geom id=1 octet_length=Some(9) hex=010300000000000000
P0|  stored-geom id=2 octet_length=Some(9) hex=010300000000000000
P0|  OPEN Ok; covering().is_some()=true covering=Some(CoveringBbox { xmin: FieldPath(["bbox", "xmin"]), ymin: FieldPath(["bbox", "ymin"]), xmax: FieldPath(["bbox", "xmax"]), ymax: FieldPath(["bbox", "ymax"]) }) geometry_encoding=Polygon
P0|  admission sanity_level=NotChecked sanity_reason="no format rule was applied, so nothing about the coordinates was assumed and there is nothing to convict"
P0|  first-look (ViewportQuery::all, limit 10000) area=none limit=Some(10000)
P0|    streamed ids=[] batches=0
P0|    end=next_into returned Some(Err): Wkb("polygon with zero rings") / display: wkb: polygon with zero rings
P0|  q2 control extent + 500 m area=[2599500, 1199500, 2600800, 1200800] limit=None
P0|    streamed ids=[0] batches=1
P0|    end=next_into returned None (clean end)
P0|  q4 control alone area=[2599950, 1199950, 2600350, 1200350] limit=None
P0|    streamed ids=[0] batches=1
P0|    end=next_into returned None (clean end)
P0|  q6 around origin area=[-1000, -1000, 1000, 1000] limit=None
P0|    streamed ids=[] batches=0
P0|    end=next_into returned None (clean end)
P0|  q9 far from every row area=[2650000, 1250000, 2650500, 1250500] limit=None
P0|    streamed ids=[] batches=0
P0|    end=next_into returned None (clean end)
P0|FILE P0-2 E-P path=D:/wt-data/covp0-1216/files/p0-file-e-p-point-declared.parquet size=4611 sha256=2702c61c871a55d29108ef7a068ee06129843eda9a7a5a4516a9ecc28f0f71dc
P0|P0-2 FILE E-P declared geometry_types=[Point]
P0|  row id=0 control point wkb_len=21 wkb_hex=0101000000000000006BD643410000000016503241 bbox=Some([Some(2600150.0), Some(1200150.0), Some(2600150.0), Some(1200150.0)])
P0|  row id=1 empty Point EMPTY_POINT_WKB_LE, NULL struct wkb_len=21 wkb_hex=0101000000000000000000F87F000000000000F87F bbox=None
P0|  row id=2 empty Point EMPTY_POINT_WKB_BE, four NaN members wkb_len=21 wkb_hex=00000000017FF80000000000007FF8000000000000 bbox=Some([Some(NaN), Some(NaN), Some(NaN), Some(NaN)])
P0|  stored id=0 struct_is_null=false xmin=2600150.0 ymin=1200150.0 xmax=2600150.0 ymax=1200150.0
P0|  stored id=1 struct_is_null=true xmin=NULL ymin=NULL xmax=NULL ymax=NULL
P0|  stored id=2 struct_is_null=false xmin=nan ymin=nan xmax=nan ymax=nan
P0|  stored-geom id=0 octet_length=Some(21) hex=0101000000000000006BD643410000000016503241
P0|  stored-geom id=1 octet_length=Some(21) hex=0101000000000000000000F87F000000000000F87F
P0|  stored-geom id=2 octet_length=Some(21) hex=00000000017FF80000000000007FF8000000000000
P0|  OPEN Ok; covering().is_some()=true covering=Some(CoveringBbox { xmin: FieldPath(["bbox", "xmin"]), ymin: FieldPath(["bbox", "ymin"]), xmax: FieldPath(["bbox", "xmax"]), ymax: FieldPath(["bbox", "ymax"]) }) geometry_encoding=Point
P0|  admission sanity_level=NotChecked sanity_reason="no format rule was applied, so nothing about the coordinates was assumed and there is nothing to convict"
P0|  first-look (ViewportQuery::all, limit 10000) area=none limit=Some(10000)
P0|    streamed ids=[] batches=0
P0|    end=next_into returned Some(Err): Wkb("a Point with a NaN coordinate was met (WKB writes an empty Point with NaN coordinates)") / display: wkb: a Point with a NaN coordinate was met (WKB writes an empty Point with NaN coordinates)
P0|  q2 control extent + 500 m area=[2599650, 1199650, 2600650, 1200650] limit=None
P0|    streamed ids=[0] batches=1
P0|    end=next_into returned None (clean end)
P0|  q4 control alone area=[2600100, 1200100, 2600200, 1200200] limit=None
P0|    streamed ids=[0] batches=1
P0|    end=next_into returned None (clean end)
P0|  q6 around origin area=[-1000, -1000, 1000, 1000] limit=None
P0|    streamed ids=[] batches=0
P0|    end=next_into returned None (clean end)
P0|  q9 far from every row area=[2650000, 1250000, 2650500, 1250500] limit=None
P0|    streamed ids=[] batches=0
P0|    end=next_into returned None (clean end)
P0|FILE P0-2 E-MP path=D:/wt-data/covp0-1216/files/p0-file-e-mp-multipolygon-declared.parquet size=4726 sha256=3a875d67672a3e22c97f59cbc81db4d867a103fa9c833c29e1716c61f73b625c
P0|P0-2 FILE E-MP declared geometry_types=[MultiPolygon]
P0|  row id=0 control 300 m square (a Polygon row) wkb_len=93 wkb_hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241 bbox=Some([Some(2600000.0), Some(1200000.0), Some(2600300.0), Some(1200300.0)])
P0|  row id=1 MultiPolygon of two empty parts (27 bytes), NULL struct wkb_len=27 wkb_hex=010600000002000000010300000000000000010300000000000000 bbox=None
P0|  stored id=0 struct_is_null=false xmin=2600000.0 ymin=1200000.0 xmax=2600300.0 ymax=1200300.0
P0|  stored id=1 struct_is_null=true xmin=NULL ymin=NULL xmax=NULL ymax=NULL
P0|  stored-geom id=0 octet_length=Some(93) hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241
P0|  stored-geom id=1 octet_length=Some(27) hex=010600000002000000010300000000000000010300000000000000
P0|  OPEN Ok; covering().is_some()=true covering=Some(CoveringBbox { xmin: FieldPath(["bbox", "xmin"]), ymin: FieldPath(["bbox", "ymin"]), xmax: FieldPath(["bbox", "xmax"]), ymax: FieldPath(["bbox", "ymax"]) }) geometry_encoding=MultiPolygon
P0|  admission sanity_level=NotChecked sanity_reason="no format rule was applied, so nothing about the coordinates was assumed and there is nothing to convict"
P0|  first-look (ViewportQuery::all, limit 10000) area=none limit=Some(10000)
P0|    streamed ids=[] batches=0
P0|    end=next_into returned Some(Err): Wkb("[P6 placeholder] MultiPolygon part 0 has zero rings") / display: wkb: [P6 placeholder] MultiPolygon part 0 has zero rings
P0|  q2 control extent + 500 m area=[2599500, 1199500, 2600800, 1200800] limit=None
P0|    streamed ids=[0] batches=1
P0|    end=next_into returned None (clean end)
P0|  q4 control alone area=[2599950, 1199950, 2600350, 1200350] limit=None
P0|    streamed ids=[0] batches=1
P0|    end=next_into returned None (clean end)
P0|  q6 around origin area=[-1000, -1000, 1000, 1000] limit=None
P0|    streamed ids=[] batches=0
P0|    end=next_into returned None (clean end)
P0|  q9 far from every row area=[2650000, 1250000, 2650500, 1250500] limit=None
P0|    streamed ids=[] batches=0
P0|    end=next_into returned None (clean end)
P0|FILE P0-2 E-R3 path=D:/wt-data/covp0-1216/files/p0-file-e-r3-polygon-declared.parquet size=4703 sha256=469e31ed8756461947aa4117979a02bc4fbdc6e291ff109226c05012899c2d57
P0|P0-2 FILE E-R3 declared geometry_types=[Polygon]
P0|  row id=0 control 300 m square wkb_len=93 wkb_hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241 bbox=Some([Some(2600000.0), Some(1200000.0), Some(2600300.0), Some(1200300.0)])
P0|  row id=1 Polygon of three empty rings (21 bytes), NULL struct wkb_len=21 wkb_hex=010300000003000000000000000000000000000000 bbox=None
P0|  stored id=0 struct_is_null=false xmin=2600000.0 ymin=1200000.0 xmax=2600300.0 ymax=1200300.0
P0|  stored id=1 struct_is_null=true xmin=NULL ymin=NULL xmax=NULL ymax=NULL
P0|  stored-geom id=0 octet_length=Some(93) hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241
P0|  stored-geom id=1 octet_length=Some(21) hex=010300000003000000000000000000000000000000
P0|  OPEN Ok; covering().is_some()=true covering=Some(CoveringBbox { xmin: FieldPath(["bbox", "xmin"]), ymin: FieldPath(["bbox", "ymin"]), xmax: FieldPath(["bbox", "xmax"]), ymax: FieldPath(["bbox", "ymax"]) }) geometry_encoding=Polygon
P0|  admission sanity_level=NotChecked sanity_reason="no format rule was applied, so nothing about the coordinates was assumed and there is nothing to convict"
P0|  first-look (ViewportQuery::all, limit 10000) area=none limit=Some(10000)
P0|    streamed ids=[] batches=0
P0|    end=next_into returned Some(Err): Wkb("ring 0 has 0 positions; a closed ring needs at least 4") / display: wkb: ring 0 has 0 positions; a closed ring needs at least 4
P0|  q2 control extent + 500 m area=[2599500, 1199500, 2600800, 1200800] limit=None
P0|    streamed ids=[0] batches=1
P0|    end=next_into returned None (clean end)
P0|  q4 control alone area=[2599950, 1199950, 2600350, 1200350] limit=None
P0|    streamed ids=[0] batches=1
P0|    end=next_into returned None (clean end)
P0|  q6 around origin area=[-1000, -1000, 1000, 1000] limit=None
P0|    streamed ids=[] batches=0
P0|    end=next_into returned None (clean end)
P0|  q9 far from every row area=[2650000, 1250000, 2650500, 1250500] limit=None
P0|    streamed ids=[] batches=0
P0|    end=next_into returned None (clean end)
P0|FILE P0-2 E-MPt path=D:/wt-data/covp0-1216/files/p0-file-e-mpt-point-declared.parquet size=4566 sha256=d5de260e2927e75a26057f08257e907c842a0a0904b5cc5ce04bf4c10919bab2
P0|P0-2 FILE E-MPt declared geometry_types=[Point]
P0|  row id=0 control point wkb_len=21 wkb_hex=0101000000000000006BD643410000000016503241 bbox=Some([Some(2600150.0), Some(1200150.0), Some(2600150.0), Some(1200150.0)])
P0|  row id=1 MultiPoint holding one empty Point (30 bytes), NULL struct wkb_len=30 wkb_hex=0104000000010000000101000000000000000000F87F000000000000F87F bbox=None
P0|  stored id=0 struct_is_null=false xmin=2600150.0 ymin=1200150.0 xmax=2600150.0 ymax=1200150.0
P0|  stored id=1 struct_is_null=true xmin=NULL ymin=NULL xmax=NULL ymax=NULL
P0|  stored-geom id=0 octet_length=Some(21) hex=0101000000000000006BD643410000000016503241
P0|  stored-geom id=1 octet_length=Some(30) hex=0104000000010000000101000000000000000000F87F000000000000F87F
P0|  OPEN Ok; covering().is_some()=true covering=Some(CoveringBbox { xmin: FieldPath(["bbox", "xmin"]), ymin: FieldPath(["bbox", "ymin"]), xmax: FieldPath(["bbox", "xmax"]), ymax: FieldPath(["bbox", "ymax"]) }) geometry_encoding=Point
P0|  admission sanity_level=NotChecked sanity_reason="no format rule was applied, so nothing about the coordinates was assumed and there is nothing to convict"
P0|  first-look (ViewportQuery::all, limit 10000) area=none limit=Some(10000)
P0|    streamed ids=[] batches=0
P0|    end=next_into returned Some(Err): Wkb("[P6 placeholder] WKB geometry type 4 met; this open's encoding, geoarrow.point, reads WKB type 1 (Point) only") / display: wkb: [P6 placeholder] WKB geometry type 4 met; this open's encoding, geoarrow.point, reads WKB type 1 (Point) only
P0|  q2 control extent + 500 m area=[2599650, 1199650, 2600650, 1200650] limit=None
P0|    streamed ids=[0] batches=1
P0|    end=next_into returned None (clean end)
P0|  q4 control alone area=[2600100, 1200100, 2600200, 1200200] limit=None
P0|    streamed ids=[0] batches=1
P0|    end=next_into returned None (clean end)
P0|  q6 around origin area=[-1000, -1000, 1000, 1000] limit=None
P0|    streamed ids=[] batches=0
P0|    end=next_into returned None (clean end)
P0|  q9 far from every row area=[2650000, 1250000, 2650500, 1250500] limit=None
P0|    streamed ids=[] batches=0
P0|    end=next_into returned None (clean end)
P0|P0-2 END
P0|P0-3 START
P0|FILE P0-3 B (probe writer) path=D:/wt-data/covp0-1216/files/file-b-fixture-rows-with-bounds.parquet size=4779 sha256=3e634fb00b3684273bb35f6ef6a98fdf6baf9926b64388bda47b39c201131a3a
P0|FILE P0-3 A (probe writer) path=D:/wt-data/covp0-1216/files/file-a-nullable-covering.parquet size=4977 sha256=de9ce22a3b284544b3fe5904261dfd630abf6e75170b77d213980621fd986002
P0|FILE P0-3 N (probe writer) path=D:/wt-data/covp0-1216/files/file-n-nan-member.parquet size=4666 sha256=cb898e73623bba7c0b2ef90346aed64b8536c5a13b40f2b3771635ebbacc66cd
P0|P0-3 probe's recorded sha256 for comparison: B=3e634fb00b3684273bb35f6ef6a98fdf6baf9926b64388bda47b39c201131a3a A=de9ce22a3b284544b3fe5904261dfd630abf6e75170b77d213980621fd986002 N=cb898e73623bba7c0b2ef90346aed64b8536c5a13b40f2b3771635ebbacc66cd
P0|FILE-DUMP B path=D:/wt-data/covp0-1216/files/file-b-fixture-rows-with-bounds.parquet
P0|  stored id=0 struct_is_null=false xmin=2600000.0 ymin=1200000.0 xmax=2600300.0 ymax=1200300.0
P0|  stored id=1 struct_is_null=false xmin=0.0 ymin=0.0 xmax=0.0 ymax=0.0
P0|  stored id=2 struct_is_null=false xmin=2602300.0 ymin=1200000.0 xmax=2602000.0 ymax=1200300.0
P0|  stored id=3 struct_is_null=false xmin=2603100.0 ymin=1200100.0 xmax=2603200.0 ymax=1200200.0
P0|  stored-geom id=0 octet_length=Some(93) hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241
P0|  stored-geom id=1 octet_length=Some(93) hex=010300000001000000050000000000000014D8434100000000804F324100000000AAD8434100000000804F324100000000AAD8434100000000AC5032410000000014D8434100000000AC5032410000000014D8434100000000804F3241
P0|  stored-geom id=2 octet_length=Some(93) hex=010300000001000000050000000000000008DA434100000000804F3241000000009EDA434100000000804F3241000000009EDA434100000000AC5032410000000008DA434100000000AC5032410000000008DA434100000000804F3241
P0|  stored-geom id=3 octet_length=Some(93) hex=0103000000010000000500000000000000FCDB434100000000804F32410000000092DC434100000000804F32410000000092DC434100000000AC50324100000000FCDB434100000000AC50324100000000FCDB434100000000804F3241
P0|FILE-DUMP A path=D:/wt-data/covp0-1216/files/file-a-nullable-covering.parquet
P0|  stored id=0 struct_is_null=false xmin=2600000.0 ymin=1200000.0 xmax=2600300.0 ymax=1200300.0
P0|  stored id=1 struct_is_null=true xmin=NULL ymin=NULL xmax=NULL ymax=NULL
P0|  stored id=2 struct_is_null=false xmin=NULL ymin=1200000.0 xmax=2602300.0 ymax=1200300.0
P0|  stored-geom id=0 octet_length=Some(93) hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241
P0|  stored-geom id=1 octet_length=Some(93) hex=010300000001000000050000000000000014D8434100000000804F324100000000AAD8434100000000804F324100000000AAD8434100000000AC5032410000000014D8434100000000AC5032410000000014D8434100000000804F3241
P0|  stored-geom id=2 octet_length=Some(93) hex=010300000001000000050000000000000008DA434100000000804F3241000000009EDA434100000000804F3241000000009EDA434100000000AC5032410000000008DA434100000000AC5032410000000008DA434100000000804F3241
P0|FILE-DUMP N path=D:/wt-data/covp0-1216/files/file-n-nan-member.parquet
P0|  stored id=0 struct_is_null=false xmin=2600000.0 ymin=1200000.0 xmax=2600300.0 ymax=1200300.0
P0|  stored id=1 struct_is_null=false xmin=nan ymin=1200000.0 xmax=2601300.0 ymax=1200300.0
P0|  stored-geom id=0 octet_length=Some(93) hex=010300000001000000050000000000000020D6434100000000804F324100000000B6D6434100000000804F324100000000B6D6434100000000AC5032410000000020D6434100000000AC5032410000000020D6434100000000804F3241
P0|  stored-geom id=1 octet_length=Some(93) hex=010300000001000000050000000000000014D8434100000000804F324100000000AAD8434100000000804F324100000000AAD8434100000000AC5032410000000014D8434100000000AC5032410000000014D8434100000000804F3241
P0|P0-3 FILE E path=D:/wt-data/covp0-1216/files/p0-file-e-polygon-declared.parquet
P0|P0-3 E q2 control extent + 500 m area=[2599500, 1199500, 2600800, 1200800] today=ok[0] term=ok[0, 2] keep-alone=ok[]
P0|P0-3 CHECK E q2 control extent + 500 m: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[2] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[2]
P0|P0-3 E q4 control alone area=[2599950, 1199950, 2600350, 1200350] today=ok[0] term=ok[0, 2] keep-alone=ok[]
P0|P0-3 CHECK E q4 control alone: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[2] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[2]
P0|P0-3 E q6 around origin area=[-1000, -1000, 1000, 1000] today=ok[] term=ok[] keep-alone=ok[]
P0|P0-3 CHECK E q6 around origin: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[]
P0|P0-3 E q9 far from every row area=[2650000, 1250000, 2650500, 1250500] today=ok[] term=ok[] keep-alone=ok[]
P0|P0-3 CHECK E q9 far from every row: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[]
P0|P0-3 FILE E-P path=D:/wt-data/covp0-1216/files/p0-file-e-p-point-declared.parquet
P0|P0-3 E-P q2 control extent + 500 m area=[2599650, 1199650, 2600650, 1200650] today=ok[0] term=ok[0, 2] keep-alone=ok[]
P0|P0-3 CHECK E-P q2 control extent + 500 m: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[2] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[2]
P0|P0-3 E-P q4 control alone area=[2600100, 1200100, 2600200, 1200200] today=ok[0] term=ok[0, 2] keep-alone=ok[]
P0|P0-3 CHECK E-P q4 control alone: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[2] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[2]
P0|P0-3 E-P q6 around origin area=[-1000, -1000, 1000, 1000] today=ok[] term=ok[] keep-alone=ok[]
P0|P0-3 CHECK E-P q6 around origin: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[]
P0|P0-3 E-P q9 far from every row area=[2650000, 1250000, 2650500, 1250500] today=ok[] term=ok[] keep-alone=ok[]
P0|P0-3 CHECK E-P q9 far from every row: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[]
P0|P0-3 FILE A path=D:/wt-data/covp0-1216/files/file-a-nullable-covering.parquet
P0|P0-3 A q2 whole-extent+margin area=[2599500, 1199500, 2602800, 1200800] today=ok[0] term=ok[0, 1, 2] keep-alone=ok[1, 2]
P0|P0-3 CHECK A q2 whole-extent+margin: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[1, 2]
P0|P0-3 A q3 cut id=1 (struct-NULL) area=[2601100, 1200100, 2601200, 1200200] today=ok[] term=ok[1, 2] keep-alone=ok[1, 2]
P0|P0-3 CHECK A q3 cut id=1 (struct-NULL): stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[1, 2]
P0|P0-3 A q5 contains-row id=1 (struct-NULL) area=[2600950, 1199950, 2601350, 1200350] today=ok[] term=ok[1, 2] keep-alone=ok[1, 2]
P0|P0-3 CHECK A q5 contains-row id=1 (struct-NULL): stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[1, 2]
P0|P0-3 A q3 cut id=2 (xmin-member-NULL) area=[2602100, 1200100, 2602200, 1200200] today=ok[] term=ok[1, 2] keep-alone=ok[1, 2]
P0|P0-3 CHECK A q3 cut id=2 (xmin-member-NULL): stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[1, 2]
P0|P0-3 A q5 contains-row id=2 (xmin-member-NULL) area=[2601950, 1199950, 2602350, 1200350] today=ok[] term=ok[1, 2] keep-alone=ok[1, 2]
P0|P0-3 CHECK A q5 contains-row id=2 (xmin-member-NULL): stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[1, 2]
P0|P0-3 A q4 control-only area=[2599950, 1199950, 2600350, 1200350] today=ok[0] term=ok[0, 1, 2] keep-alone=ok[1, 2]
P0|P0-3 CHECK A q4 control-only: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[1, 2]
P0|P0-3 A q6 around-origin area=[-1000, -1000, 1000, 1000] today=ok[] term=ok[1, 2] keep-alone=ok[1, 2]
P0|P0-3 CHECK A q6 around-origin: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[1, 2]
P0|P0-3 A q9 far from every row area=[2650000, 1250000, 2650500, 1250500] today=ok[] term=ok[1, 2] keep-alone=ok[1, 2]
P0|P0-3 CHECK A q9 far from every row: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[1, 2]
P0|P0-3 FILE B path=D:/wt-data/covp0-1216/files/file-b-fixture-rows-with-bounds.parquet
P0|P0-3 B q2 whole-extent+margin area=[2599500, 1199500, 2603800, 1200800] today=ok[0, 2, 3] term=ok[0, 2, 3] keep-alone=ok[2]
P0|P0-3 CHECK B q2 whole-extent+margin: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[]
P0|P0-3 B q3 cut id=1 (zeros) area=[2601100, 1200100, 2601200, 1200200] today=ok[] term=ok[2] keep-alone=ok[2]
P0|P0-3 CHECK B q3 cut id=1 (zeros): stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[2]
P0|P0-3 B q5 contains-row id=1 (zeros) area=[2600950, 1199950, 2601350, 1200350] today=ok[] term=ok[2] keep-alone=ok[2]
P0|P0-3 CHECK B q5 contains-row id=1 (zeros): stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[2]
P0|P0-3 B q3 cut id=2 (swapped-x) area=[2602100, 1200100, 2602200, 1200200] today=ok[] term=ok[2] keep-alone=ok[2]
P0|P0-3 CHECK B q3 cut id=2 (swapped-x): stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[2]
P0|P0-3 B q5 contains-row id=2 (swapped-x) area=[2601950, 1199950, 2602350, 1200350] today=ok[2] term=ok[2] keep-alone=ok[2]
P0|P0-3 CHECK B q5 contains-row id=2 (swapped-x): stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[]
P0|P0-3 B q3 margin-only id=3 area=[2603020, 1200020, 2603080, 1200080] today=ok[] term=ok[2] keep-alone=ok[2]
P0|P0-3 CHECK B q3 margin-only id=3: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[2]
P0|P0-3 B q7 inside-stored-box id=3 area=[2603120, 1200120, 2603180, 1200180] today=ok[3] term=ok[2, 3] keep-alone=ok[2]
P0|P0-3 CHECK B q7 inside-stored-box id=3: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[2]
P0|P0-3 B q5 contains-row id=3 (inward-100m) area=[2602950, 1199950, 2603350, 1200350] today=ok[3] term=ok[2, 3] keep-alone=ok[2]
P0|P0-3 CHECK B q5 contains-row id=3 (inward-100m): stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[2]
P0|P0-3 B q4 control-only area=[2599950, 1199950, 2600350, 1200350] today=ok[0] term=ok[0, 2] keep-alone=ok[2]
P0|P0-3 CHECK B q4 control-only: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[2]
P0|P0-3 B q6 around-origin area=[-1000, -1000, 1000, 1000] today=ok[1] term=ok[1, 2] keep-alone=ok[2]
P0|P0-3 CHECK B q6 around-origin: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[2]
P0|P0-3 B q9 far from every row area=[2650000, 1250000, 2650500, 1250500] today=ok[] term=ok[2] keep-alone=ok[2]
P0|P0-3 CHECK B q9 far from every row: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[2]
P0|P0-3 FILE N path=D:/wt-data/covp0-1216/files/file-n-nan-member.parquet
P0|P0-3 N q2 whole-extent+margin area=[2599500, 1199500, 2601800, 1200800] today=ok[0, 1] term=ok[0, 1] keep-alone=ok[]
P0|P0-3 CHECK N q2 whole-extent+margin: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[]
P0|P0-3 N q3 cut id=1 (xmin-NaN) area=[2601100, 1200100, 2601200, 1200200] today=ok[] term=ok[1] keep-alone=ok[]
P0|P0-3 CHECK N q3 cut id=1 (xmin-NaN): stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[1]
P0|P0-3 N q5 contains-row id=1 (xmin-NaN) area=[2600950, 1199950, 2601350, 1200350] today=ok[] term=ok[1] keep-alone=ok[]
P0|P0-3 CHECK N q5 contains-row id=1 (xmin-NaN): stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[1]
P0|P0-3 N q4 control-only area=[2599950, 1199950, 2600350, 1200350] today=ok[0, 1] term=ok[0, 1] keep-alone=ok[]
P0|P0-3 CHECK N q4 control-only: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[]
P0|P0-3 N q6 around-origin area=[-1000, -1000, 1000, 1000] today=ok[] term=ok[] keep-alone=ok[]
P0|P0-3 CHECK N q6 around-origin: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[1] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[]
P0|P0-3 N q9 far from every row area=[2650000, 1250000, 2650500, 1250500] today=ok[] term=ok[] keep-alone=ok[]
P0|P0-3 CHECK N q9 far from every row: stored-box-rows-where-term-differs-from-box-test=[] first-kind-decodable-rows-left-out-by-term=[1] protected-empty-rows-kept-by-term-and-not-by-today=[] protected-empty-rows-kept-by-keep-alone=[] rows-in-term-not-in-today=[]
P0|P0-3 H-4 E-P rows whose geometry equals the EMPTY_POINT_WKB_LE literal (WHERE "geometry" = '\x01\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\xF8\x7F\x00\x00\x00\x00\x00\x00\xF8\x7F'): ok[1]
P0|P0-3 H-4 E-P rows whose geometry equals the EMPTY_POINT_WKB_BE literal (WHERE "geometry" = '\x00\x00\x00\x00\x01\x7F\xF8\x00\x00\x00\x00\x00\x00\x7F\xF8\x00\x00\x00\x00\x00\x00'): ok[2]
P0|SER term: error=false
P0|SER term: where-clause node classes/types (count): {"COLUMN_REF/COLUMN_REF": 20, "COMPARISON/COMPARE_GREATERTHANOREQUALTO": 5, "COMPARISON/COMPARE_LESSTHANOREQUALTO": 6, "COMPARISON/COMPARE_NOTEQUAL": 2, "CONJUNCTION/CONJUNCTION_AND": 3, "CONJUNCTION/CONJUNCTION_OR": 2, "CONSTANT/VALUE_CONSTANT": 7, "FUNCTION/FUNCTION": 1, "OPERATOR/OPERATOR_IS_NOT_NULL": 1, "OPERATOR/OPERATOR_IS_NULL": 4, "OPERATOR/OPERATOR_NOT": 1, "PARAMETER/VALUE_PARAMETER": 4}
P0|SER term: P3 walk over the where clause: parameters=4 forbidden-nodes=["function `octet_length` (is_operator=false)"]
P0|SER term: CONSTANT node {"alias":"","class":"CONSTANT","query_location":232,"type":"VALUE_CONSTANT","value":{"is_null":false,"type":{"id":"INTEGER","type_info":null},"value":21}}
P0|SER term: CONSTANT node {"alias":"","class":"CONSTANT","query_location":253,"type":"VALUE_CONSTANT","value":{"is_null":false,"type":{"id":"VARCHAR","type_info":null},"value":"\\x01\\x01\\x00\\x00\\x00\\x00\\x00\\x00\\x00\\x00\\x00\\xF8\\x7F\\x00\\x00\\x00\\x00\\x00\\x00\\xF8\\x7F"}}
P0|SER term: CONSTANT node {"alias":"","class":"CONSTANT","query_location":358,"type":"VALUE_CONSTANT","value":{"is_null":false,"type":{"id":"VARCHAR","type_info":null},"value":"\\x00\\x00\\x00\\x00\\x01\\x7F\\xF8\\x00\\x00\\x00\\x00\\x00\\x00\\x7F\\xF8\\x00\\x00\\x00\\x00\\x00\\x00"}}
P0|SER term: CONSTANT node {"alias":"","class":"CONSTANT","query_location":572,"type":"VALUE_CONSTANT","value":{"is_null":false,"type":{"id":"DOUBLE","type_info":null},"value":-1.7976931348623157e+308}}
P0|SER term: CONSTANT node {"alias":"","class":"CONSTANT","query_location":652,"type":"VALUE_CONSTANT","value":{"is_null":false,"type":{"id":"DOUBLE","type_info":null},"value":1.7976931348623157e+308}}
P0|SER term: CONSTANT node {"alias":"","class":"CONSTANT","query_location":696,"type":"VALUE_CONSTANT","value":{"is_null":false,"type":{"id":"DOUBLE","type_info":null},"value":-1.7976931348623157e+308}}
P0|SER term: CONSTANT node {"alias":"","class":"CONSTANT","query_location":776,"type":"VALUE_CONSTANT","value":{"is_null":false,"type":{"id":"DOUBLE","type_info":null},"value":1.7976931348623157e+308}}
P0|SER term: comparison on the geometry column {"alias":"","class":"COMPARISON","left":{"alias":"","class":"COLUMN_REF","column_names":["geometry"],"query_location":239,"type":"COLUMN_REF"},"query_location":250,"right":{"alias":"","class":"CONSTANT","query_location":253,"type":"VALUE_CONSTANT","value":{"is_null":false,"type":{"id":"VARCHAR","type_info":null},"value":"\\x01\\x01\\x00\\x00\\x00\\x00\\x00\\x00\\x00\\x00\\x00\\xF8\\x7F\\x00\\x00\\x00\\x00\\x00\\x00\\xF8\\x7F"}},"type":"COMPARE_NOTEQUAL"}
P0|SER term: comparison on the geometry column {"alias":"","class":"COMPARISON","left":{"alias":"","class":"COLUMN_REF","column_names":["geometry"],"query_location":344,"type":"COLUMN_REF"},"query_location":355,"right":{"alias":"","class":"CONSTANT","query_location":358,"type":"VALUE_CONSTANT","value":{"is_null":false,"type":{"id":"VARCHAR","type_info":null},"value":"\\x00\\x00\\x00\\x00\\x01\\x7F\\xF8\\x00\\x00\\x00\\x00\\x00\\x00\\x7F\\xF8\\x00\\x00\\x00\\x00\\x00\\x00"}},"type":"COMPARE_NOTEQUAL"}
P0|SER today's clause: error=false
P0|SER today's clause: where-clause node classes/types (count): {"COLUMN_REF/COLUMN_REF": 4, "COMPARISON/COMPARE_GREATERTHANOREQUALTO": 2, "COMPARISON/COMPARE_LESSTHANOREQUALTO": 2, "CONJUNCTION/CONJUNCTION_AND": 1, "PARAMETER/VALUE_PARAMETER": 4}
P0|SER today's clause: P3 walk over the where clause: parameters=4 forbidden-nodes=[]
P0|P0-3 END
P0|FILES-WRITTEN count=16 write_failures=0
P0|DONE
````

Refusals: none. No hook, check or permission refusal occurred in this run, and no call was refused. (The shared hold's MACHINE_WAITING lines in m-01-hold.txt and m-02-hold.txt are queue notices, not refusals.)
