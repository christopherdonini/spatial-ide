*The tester's probe report for the node open-path-hive-key-and-footer-column-alignment, under the advisor's ruling ADV-2026-12-03-12 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-12-the-open-paths-probe-may-start-now-the-grade-waits-for-it.md`), on the architect's read (`state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-architect-read.md`). Filed by the custodian from the tester's hand-back message, its text byte for byte with the harness's two-space indent removed (21208 bytes, sha256 abef671fb09265fcc28c89f4d18c462d2fbe940b731af468a54c07eacadfd792); the tester wrote no file. The custodian asked for it again after the tester's final report call was refused, one report per result; its first, interim hand-back had said that its build hold was running. It went to the advisor at once, as item 3 asks, as logged at 2026-12-03T11:54:23Z (date -u, the hold note). The scratch crate, its logs and the nine fixtures stay under D:/wt-data/probe-openpath. Nothing in it is a ruling, and no form names a fix shape until the advisor says.*

---

PROBE: T1 replaced, opened; T2 replaced, opened; T3 replaced, refused IdentityUnusable; T4 replaced, refused Source; T5 replaced, opened; REPLACED WITHOUT REFUSAL: yes

Source of every fact below: D:/wt-data/probe-openpath/p-02-run.log (runs) and p-01-build.log (build). I ran nothing new for this report.

RUN FACTS
- Model: Sonnet 5.5 (claude-sonnet-5-5); no override; no context handoff; no usage figures.
- Checkout: detached read worktree at 9770826330b7ed72539641bb4b0f69a70e7996c5.
- DuckDB `SELECT version()` = v1.5.5.
- Lockfiles (scratch / workspace): duckdb 1.10505.0 / 1.10505.0; libduckdb-sys 1.10505.0 / 1.10505.0; arrow 58.4.0 / 58.4.0; parquet 58.4.0 / 58.4.0. All agree.

FOUR FAILURE CLASSES
1. Interface: the probe calls Dataset::open_cancellable(path, None, None, &CancelToken::new(), PoolConfig::default()), the call Catalog::open_cancellable makes. The kernel's open request carries no identity unless the client declares one. Reads: stream_with_cancel (canvas, unprojected), stream_projected_with_cancel (canvas, projected), stream_for_publish (publish); all three reach the same private stream_inner. NOT run: the kernel's open_under and the SKP wire; the test files' own open with a declared identity (they call Dataset::open with none, which matches what I ran).
2. Result claims point to existing files: p-02-run.log and p-01-build.log.
3. Operator-facing lines describe this commit (the checkout above).
4. Assertions reached: the probe asserts nothing; it prints facts, and every fixture reached its printing steps.

WHAT DUCKDB BINDS
A k=v folder key equal to a file column replaces that column's values. DuckDB keeps the file's name and position, sets the type to the key's type, adds no second field, and gives no bind error. The DESCRIBE count equals the footer's top-level field count in all nine runs. `zone=` and `ZONE=` behave the same.

PER FIXTURE, in the order step 2 asks

T1: kv-zone/zone=folder, clash column zone. Shape: id UInt64, geometry Binary, zone Utf8.
- DESCRIBE count 3: id UBIGINT, geometry GEOMETRY (with the PROJJSON CRS), zone VARCHAR. Footer: 3 top-level fields (id, geometry, zone).
- DuckDB first five of zone: folder | folder | folder | folder | folder. File's own (parquet crate, Utf8): col0-row0 | col0-row1 | col0-row2 | col0-row3 | col0-row4.
- Engine open: Ok. Resident names id, geometry, zone; types UInt64, Binary, Utf8. covering is_some=false.
- Reads (10 rows each): stream_with_cancel emits id and geometry only; stream_projected_with_cancel gives folder x5; stream_for_publish gives folder x5.
- Control plain/zone-shape: same three columns bound; DuckDB first five col0-row0 .. col0-row4, equal to the file's own; open Ok; both projected reads give col0-row0 .. col0-row4.

T2: kv-zone-upper/ZONE=folder, clash column zone. Shape as T1.
- DESCRIBE count 3 with zone VARCHAR; footer 3 fields; DuckDB first five folder x5; file's own col0-row0 .. col0-row4.
- Engine open: Ok, same names and types as T1; both projected reads give folder x5. Control is T1's.

T3: kv-id/id=7, clash column id. Shape: id UInt64, geometry Binary.
- DESCRIBE count 2: id BIGINT, geometry GEOMETRY. Footer: 2 fields (id, geometry).
- DuckDB first five of id: 7 | 7 | 7 | 7 | 7. File's own: 0 | 1 | 2 | 3 | 4 (UInt64).
- Engine open: Err, kind IdentityUnusable, column "id", candidate_columns ["id"]. Detail, verbatim from the log: `10 rows carry only 1 distinct values, so at least two features share an identity. ADR-010 rule 2 resolves a pick through this id, and a shared id returns a wrong-but-plausible feature with nothing raised`. Display, verbatim: `refused: `id` cannot serve as stable feature identity — 10 rows carry only 1 distinct values, so at least two features share an identity. ADR-010 rule 2 resolves a pick through this id, and a shared id returns a wrong-but-plausible feature with nothing raised. Synthesizing a row ordinal instead is the hazard ADR-010 rule 2 exists to prevent`.
- No dataset, so no read.
- Control plain/std-shape: DuckDB id UBIGINT, first five 0 | 1 | 2 | 3 | 4; open Ok (names id, geometry); stream_with_cancel gives id 0 | 1 | 2 | 3 | 4 (UInt64); resolve_projection(["id"]) refused as AttributeUnpublishable (identity column), so no projected read.

T4: kv-geom/geometry=a, clash column geometry. Shape as T3.
- DESCRIBE count 2: id UBIGINT, geometry VARCHAR. Footer: 2 fields.
- DuckDB first five of geometry: a | a | a | a | a. File's own: WKB hex (Binary), beginning 010300000001000000040000000000000020d64341.
- Engine open: Err, kind Source. Detail, verbatim: `geometry column `geometry` is Utf8; WKB must be a binary column`. Display is the same with the prefix `source: `.
- No dataset, so no read.
- Control plain/std-shape: DuckDB geometry GEOMETRY, POLYGON values; open Ok; stream_with_cancel emits GeoArrow polygons; resolve_projection(["geometry"]) refused as AttributeUnpublishable.

T5: kv-bbox/bbox=a, clash column bbox. Shape: CC-6 spec (bbox Struct plus covering metadata).
- DESCRIBE count 3: id UBIGINT, geometry GEOMETRY, bbox VARCHAR. Footer: 3 fields.
- DuckDB first five of bbox: a | a | a | a | a. File's own: the struct {xmin: 2600000.0, ymin: 1200000.0, xmax: 2600001...} and so on.
- Engine open: Ok. Resident names id, geometry, bbox; types UInt64, Binary, Utf8. covering is_some=false.
- Reads (10 rows each): stream_with_cancel emits id and geometry only; stream_projected_with_cancel gives a x5 (Utf8); stream_for_publish gives a x5 (Utf8).
- Control plain/bbox-shape: DuckDB bbox STRUCT(xmin DOUBLE, ymin DOUBLE, xmax DOUBLE, ymax DOUBLE), first five equal to the file's own; open Ok with the Struct resident type; covering is_some=true; resolve_projection(["bbox"]) refused as AttributeUnpublishable (a Struct is not admissible), so no projected read.
- rows_over_true_extent was not run.

HOLDS
- Hold 1 (build): command shape: cd <data>/probe && powershell.exe -NoProfile -ExecutionPolicy Bypass -File <profile>/Development/Claude/machine/machine.ps1 hold shared -Project SpatialIDE -What "open-path probe: build" -Minutes 45 -MaxWaitMinutes 120 && CARGO_TARGET_DIR=D:/wt-targets/probe-openpath TMP=D:/wt-data/probe-openpath/tmp TEMP=D:/wt-data/probe-openpath/tmp cargo build > D:/wt-data/probe-openpath/p-01-build.log 2>&1 ; rc=$? ; powershell.exe ... machine.ps1 release -Project SpatialIDE ; exit $rc. Exit 0. Duration: cargo reports 8m 22s; the hold's own duration was not recorded. df before: C: 43489 MB free, D: 51974 MB free. After: C: 43471, D: 49189.
- Hold 2 (runs): same shape with -What "open-path probe: runs" -Minutes 15 and D:/wt-targets/probe-openpath/debug/probe.exe > D:/wt-data/probe-openpath/p-02-run.log 2>&1 in place of cargo build. Exit 0. Duration not recorded. df before: C: 43471, D: 49189. After: C: 43490, D: 42308.
- Build folder: 1517 MB (du -sm on D:).
- D: free fell about 6.9 GB during the runs hold; I did not investigate. It stays above the 30720 MB floor.
- No hold ended with exit code 96 to 99. Every step ran.

DEPARTURES
1. spatial-engine dependency carries features = ["fixture"] (LV95_PROJJSON lives in that gated module).
2. I copied the read checkout's .cargo/config.toml into the scratch crate's .cargo folder (clang-cl CXX and -DDUCKDB_STATIC_BUILD), so the bundled DuckDB builds as the build of record does.
3. The probe binary writes the fixtures at the start of its run with ArrowWriter; they were not written beforehand.
4. The unprojected canvas stream does not emit attribute columns, so attribute reads use the projected and publish streams; where resolve_projection refuses (id, geometry, bbox Struct controls) there is no attribute-stream read.
5. The kernel's open_under and the SKP wire were not run (see class 1).
6. Earlier interim hand-backs: the first was delivered; the second and third were refused.
Stops: none. Nothing written in any checkout; main checkout not opened; no git writes; no app, port or dev server; O2 not looked for.

SCRATCH CRATE (D:/wt-data/probe-openpath/probe). Also in the folder: Cargo.lock (copied from the workspace's, updated by the first build) and .cargo/config.toml (copied from the read checkout).

Cargo.toml (the profile blocks from [profile.release] to the end are the workspace's, as printed from D:/wt/read-1203d/Cargo.toml):
```toml
[package]
name = "probe"
version = "0.0.0"
edition = "2021"
publish = false

[dependencies]
spatial-engine = { path = "D:/wt/read-1203d/engine", features = ["fixture"] }
duckdb = { version = "1.10505.0", features = ["bundled", "parquet", "json"] }
arrow = { version = "58", default-features = false, features = ["ipc"] }
parquet = { version = "58", default-features = false, features = ["arrow", "snap"] }

[workspace]

[profile.release]
# Kept for profiling the workspace's own crates, as the bake-off crate does.
debug = true

# …but not for dependencies. DuckDB is a vendored C++ tree, and its debug info alone runs to
# gigabytes: with it on, one `cargo build --release` filled this machine's disk. Nobody steps
# through libduckdb-sys here.
[profile.release.package."*"]
debug = false

# DuckDB is compiled from vendored C++ sources. With debug info on — cargo's default for the dev
# profile, which `cc` picks up — the resulting static library and its object files run to several
# gigabytes and filled this machine's disk. Dependencies are not what anyone steps through here, so
# they build without it; workspace crates keep theirs.
[profile.dev.package."*"]
debug = false

[profile.dev.package.libduckdb-sys]
debug = false
# Optimizing the vendored C++ costs build time once and buys it back on every query in every test.
opt-level = 2

# The geometry crates the LOD tier builder runs per feature (`engine/src/lod.rs`), for exactly the
# reason above: unoptimized, one `cargo test` pass over the 100 000-feature `polygons-100k` ladder
# runs `simplify_vw_preserve` and `is_valid()` once per feature per tier with no optimization at all,
# and a suite nobody can afford to run is a suite that stops being run. Optimizing them costs build
# time once. **No duration is stated here**: a figure in a comment is an unmeasured claim
# (`docs/08`), and this is a structural reason, not a measurement.
#
# **A build-profile decision and nothing else.** No product behaviour, no declared value and no
# measurement depends on it; any figure the tester takes is taken from a `--release` build, where
# these settings do not apply at all.
[profile.dev.package.geo]
opt-level = 2
[profile.dev.package.geo-types]
opt-level = 2
[profile.dev.package.i_overlay]
opt-level = 2
[profile.dev.package.i_float]
opt-level = 2
[profile.dev.package.i_shape]
opt-level = 2
[profile.dev.package.i_key_sort]
opt-level = 2
[profile.dev.package.i_tree]
opt-level = 2
[profile.dev.package.robust]
opt-level = 2
[profile.dev.package.rstar]
opt-level = 2
[profile.dev.package.spade]
opt-level = 2
[profile.dev.package.wkb]
opt-level = 2
```

src/main.rs (the only source file):
```rust
use std::path::{Path, PathBuf};
use std::sync::Arc;

use arrow::array::{Array, ArrayRef, BinaryBuilder, Float64Array, StringBuilder, StructArray, UInt64Builder};
use arrow::datatypes::{DataType, Field, Fields, Schema};
use arrow::record_batch::RecordBatch;
use arrow::util::display::array_value_to_string;
use parquet::arrow::arrow_reader::ParquetRecordBatchReaderBuilder;
use parquet::arrow::ArrowWriter;
use parquet::file::metadata::KeyValue;
use parquet::file::properties::WriterProperties;
use parquet::file::reader::{FileReader, SerializedFileReader};

use spatial_engine::{CancelToken, Dataset, PoolConfig, ViewportQuery};

const N: u64 = 10;

#[derive(Clone, Copy, PartialEq)]
enum Shape {
    Zone,  // id, geometry, zone(Utf8)  (b1 helper shape)
    Std,   // id, geometry              (covering test standard spec)
    Bbox,  // id, geometry, bbox struct + covering (CC-6 spec)
}

fn write(path: &Path, shape: Shape) {
    let mut ids = UInt64Builder::new();
    let mut geoms = BinaryBuilder::new();
    let mut xs: [Vec<f64>; 4] = [vec![], vec![], vec![], vec![]];
    for i in 0..N {
        ids.append_value(i);
        let (e, n) = (2_600_000.0 + i as f64, 1_200_000.0 + i as f64);
        geoms.append_value(spatial_engine::wkb::encode_polygon(&[vec![
            [e, n], [e + 1.0, n], [e + 1.0, n + 1.0], [e, n],
        ]]));
        xs[0].push(e); xs[1].push(n); xs[2].push(e + 1.0); xs[3].push(n + 1.0);
    }
    let mut fields = vec![
        Field::new("id", DataType::UInt64, false),
        Field::new("geometry", DataType::Binary, false),
    ];
    let mut arrays: Vec<ArrayRef> = vec![Arc::new(ids.finish()), Arc::new(geoms.finish())];
    let mut covering = String::new();
    match shape {
        Shape::Zone => {
            let mut b = StringBuilder::new();
            for i in 0..N { b.append_value(format!("col0-row{i}")); }
            fields.push(Field::new("zone", DataType::Utf8, true));
            arrays.push(Arc::new(b.finish()));
        }
        Shape::Std => {}
        Shape::Bbox => {
            let names = ["xmin", "ymin", "xmax", "ymax"];
            let cf: Fields = names.iter().map(|n| Field::new(*n, DataType::Float64, false)).collect();
            let ca: Vec<ArrayRef> = xs.iter().map(|v| Arc::new(Float64Array::from(v.clone())) as ArrayRef).collect();
            arrays.push(Arc::new(StructArray::new(cf.clone(), ca, None)));
            fields.push(Field::new("bbox", DataType::Struct(cf), false));
            covering = ",\"covering\":{\"bbox\":{\"xmin\":[\"bbox\",\"xmin\"],\"ymin\":[\"bbox\",\"ymin\"],\"xmax\":[\"bbox\",\"xmax\"],\"ymax\":[\"bbox\",\"ymax\"]}}".to_string();
        }
    }
    let schema = Arc::new(Schema::new(fields));
    let batch = RecordBatch::try_new(schema.clone(), arrays).unwrap();
    let geo = format!(
        "{{\"version\":\"1.1.0\",\"primary_column\":\"geometry\",\"columns\":{{\"geometry\":{{\
          \"encoding\":\"WKB\",\"geometry_types\":[\"Polygon\"]{covering},\"crs\":{}}}}}}}",
        spatial_engine::fixture::LV95_PROJJSON
    );
    let props = WriterProperties::builder()
        .set_key_value_metadata(Some(vec![KeyValue::new("geo".to_string(), geo)]))
        .build();
    std::fs::create_dir_all(path.parent().unwrap()).unwrap();
    let mut w = ArrowWriter::try_new(std::fs::File::create(path).unwrap(), schema, Some(props)).unwrap();
    w.write(&batch).unwrap();
    w.close().unwrap();
}

fn short(s: String) -> String {
    if s.len() > 48 { format!("{}...", &s[..48]) } else { s }
}

fn col_values(b: &RecordBatch, name: &str, n: usize) -> Option<String> {
    let a = b.column_by_name(name)?;
    let v: Vec<String> = (0..a.len().min(n))
        .map(|r| short(array_value_to_string(a, r).unwrap_or_else(|e| format!("<{e}>"))))
        .collect();
    Some(format!("[{}] type={}", v.join(" | "), a.data_type()))
}

fn bind(path: &str, clash: &str) {
    let conn = duckdb::Connection::open_in_memory().unwrap();
    let q = format!("DESCRIBE SELECT * FROM read_parquet('{path}')");
    let mut stmt = conn.prepare(&q).unwrap();
    let rows: Vec<(String, String)> = stmt
        .query_map([], |r| Ok((r.get::<_, String>(0)?, r.get::<_, String>(1)?)))
        .unwrap()
        .map(|x| x.unwrap())
        .collect();
    println!("  DuckDB DESCRIBE count={}:", rows.len());
    for (i, (n, t)) in rows.iter().enumerate() {
        println!("    {i}: {n:?} {t}");
    }
    let rdr = SerializedFileReader::new(std::fs::File::open(path).unwrap()).unwrap();
    let root = rdr.metadata().file_metadata().schema_descr().root_schema().clone();
    let names: Vec<String> = root.get_fields().iter().map(|f| f.name().to_string()).collect();
    println!("  footer top-level field count={} names={:?}", names.len(), names);
    // DuckDB's first five of the clashing column
    let sel = format!("SELECT CAST(\"{clash}\" AS VARCHAR) FROM read_parquet('{path}') LIMIT 5");
    match conn.prepare(&sel) {
        Ok(mut s) => {
            let v: Vec<String> = s
                .query_map([], |r| r.get::<_, Option<String>>(0))
                .unwrap()
                .map(|x| short(x.unwrap().unwrap_or("NULL".into())))
                .collect();
            println!("  DuckDB first5 of {clash:?}: [{}]", v.join(" | "));
        }
        Err(e) => println!("  DuckDB first5 of {clash:?}: ERROR {e}"),
    }
    let mut b = ParquetRecordBatchReaderBuilder::try_new(std::fs::File::open(path).unwrap())
        .unwrap()
        .with_batch_size(5)
        .build()
        .unwrap();
    let batch = b.next().unwrap().unwrap();
    match col_values(&batch, clash, 5) {
        Some(s) => println!("  file's own first5 of {clash:?}: {s}"),
        None => println!("  file's own first5 of {clash:?}: column absent in file"),
    }
}

fn drain(mut s: spatial_engine::stream::BatchStream) -> Result<Vec<RecordBatch>, String> {
    let mut out = Vec::new();
    let mut buf = Vec::new();
    while let Some(info) = s.next_into(&mut buf) {
        info.map_err(|e| format!("{e:?} | {e}"))?;
        let reader = arrow::ipc::reader::StreamReader::try_new(std::io::Cursor::new(&buf), None).unwrap();
        for b in reader {
            out.push(b.unwrap());
        }
        buf.clear();
    }
    Ok(out)
}

fn report(label: &str, r: Result<Vec<RecordBatch>, String>, clash: &str) {
    match r {
        Err(e) => println!("    {label}: stream ERR {e}"),
        Ok(bs) => {
            if bs.is_empty() {
                println!("    {label}: no batches");
                return;
            }
            let names: Vec<String> = bs[0].schema().fields().iter().map(|f| f.name().clone()).collect();
            println!("    {label}: batch columns={names:?} total_rows={}", bs.iter().map(|b| b.num_rows()).sum::<usize>());
            match col_values(&bs[0], clash, 5) {
                Some(s) => println!("    {label}: first5 of {clash:?}: {s}"),
                None => println!("    {label}: {clash:?} not emitted in the batch"),
            }
        }
    }
}

fn engine_open(path: &Path, clash: &str, label: &str) {
    println!("  ENGINE open [{label}] = Dataset::open_cancellable(path, None, None, &CancelToken::new(), PoolConfig::default())");
    match Dataset::open_cancellable(path, None, None, &CancelToken::new(), PoolConfig::default()) {
        Err(e) => println!("    Err: Debug={e:?}\n         Display={e}"),
        Ok(ds) => {
            let names: Vec<String> = ds.file_schema().fields().iter().map(|f| f.name().clone()).collect();
            let types: Vec<String> = ds.file_schema().fields().iter().map(|f| f.data_type().to_string()).collect();
            println!("    Ok: resident names={names:?} types={types:?}");
            println!("    covering is_some={}", ds.covering().is_some());
            report("stream_with_cancel (canvas, unprojected)", ds.stream_with_cancel(&ViewportQuery::all(), CancelToken::new()).map_err(|e| format!("{e:?}")).and_then(drain), clash);
            match ds.resolve_projection(&[clash.to_string()]) {
                Err(e) => println!("    resolve_projection([{clash:?}]) Err: {e:?} | {e}"),
                Ok(p) => {
                    report("stream_projected_with_cancel (canvas, projected)", ds.stream_projected_with_cancel(&ViewportQuery::all(), &p, CancelToken::new()).map_err(|e| format!("{e:?}")).and_then(drain), clash);
                    report("stream_for_publish (publish)", ds.stream_for_publish(&ViewportQuery::all(), &p, CancelToken::new()).map_err(|e| format!("{e:?}")).and_then(drain), clash);
                }
            }
        }
    }
}

fn main() {
    let root = PathBuf::from("D:/wt-data/probe-openpath/fixtures");
    {
        let c = duckdb::Connection::open_in_memory().unwrap();
        let v: String = c.query_row("SELECT version()", [], |r| r.get(0)).unwrap();
        println!("DuckDB version() = {v}");
    }
    // (tag, shape, kv folder (None = control), clashing column)
    let cases: Vec<(&str, Shape, Option<&str>, &str)> = vec![
        ("T1 kv-zone", Shape::Zone, Some("kv-zone/zone=folder"), "zone"),
        ("T1 control plain-zone", Shape::Zone, Some("plain/zone-shape"), "zone"),
        ("T2 kv-zone-upper", Shape::Zone, Some("kv-zone-upper/ZONE=folder"), "zone"),
        ("T3 kv-id", Shape::Std, Some("kv-id/id=7"), "id"),
        ("T3/T4 control plain-std", Shape::Std, Some("plain/std-shape"), "id"),
        ("T4 kv-geom", Shape::Std, Some("kv-geom/geometry=a"), "geometry"),
        ("T4 control plain-std", Shape::Std, Some("plain/std-shape"), "geometry"),
        ("T5 kv-bbox", Shape::Bbox, Some("kv-bbox/bbox=a"), "bbox"),
        ("T5 control plain-bbox", Shape::Bbox, Some("plain/bbox-shape"), "bbox"),
    ];
    for (tag, shape, folder, clash) in cases {
        let dir = root.join(folder.unwrap());
        let path = dir.join("f.parquet");
        write(&path, shape);
        let p = path.to_string_lossy().replace('\\', "/");
        println!("\n=== {tag}: {p} (clash column {clash:?}) ===");
        bind(&p, clash);
        engine_open(&path, clash, tag);
    }
}
```

Files: D:/wt-data/probe-openpath/p-01-build.log, D:/wt-data/probe-openpath/p-02-run.log, D:/wt-data/probe-openpath/probe/Cargo.toml, D:/wt-data/probe-openpath/probe/src/main.rs, D:/wt-data/probe-openpath/fixtures/ (nine fixture files).
