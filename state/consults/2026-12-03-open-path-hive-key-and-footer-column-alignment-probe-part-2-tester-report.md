*The tester's second probe report for the node open-path-hive-key-and-footer-column-alignment, under the advisor's ruling ADV-2026-12-03-13 item 5 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-13-the-open-paths-fault-is-s1-full-form-placed-first-the-shape-is-the-advisors-after-the-route-read.md`), by the same tester as the first part (`state/consults/2026-12-03-open-path-hive-key-and-footer-column-alignment-probe-tester-report.md`). Filed by the custodian from the tester's hand-back message, its text byte for byte with the harness's two-space indent removed (19115 bytes, sha256 0e23f3a53a7275be9743dcdd24b1f9db9668f75a90522649d5290da5c1d037d1); the tester wrote no file. Its first build hold gave up waiting in the machine's queue (exit 97, WAIT_TIMEOUT) behind the cancel test fix's mutation run M3, whose test binary had run on for about two hours; under item 3 the custodian stopped that binary once the tester's second build hold had queued, as logged at 2026-12-03T14:04:25Z (date -u, the hold note), and the tester's holds then ran. The report was received before 2026-12-03T14:09:01Z. The scratch crate, its logs and the fixtures stay under D:/wt-data/probe-openpath. Nothing in it is a ruling.*

---

PROBE 2: FALSE: T1 own, T2 own, T3 own, T4 own, T5 own, CC-6 no clash; DEEP: replaced, opened; DECLARED: opened

Source of every fact below is D:/wt-data/probe-openpath/p-04-run2.log (the run) and p-03c-build2.log (the build). The model is still Sonnet 5.5. Usage figures: none at hand. Nothing in any checkout was changed. The read checkout D:/wt/read-1203d is kept as it was, at 9770826330b7ed72539641bb4b0f69a70e7996c5. Main has since merged PR 377's change to engine/src/lod.rs, which the open and the streams do not use.

Failure classes:
- Interface: the same Dataset::open_cancellable, canvas and publish streams as part 1.
- Results exist: p-04-run2.log.
- Lines describe this commit: the checkout above.
- Assertions: the probe prints facts and asserts nothing.

**(a) read_parquet(..., hive_partitioning = false)**
- With the option off, DuckDB binds the file's own columns in all five fixtures. There is no key column, DESCRIBE's count equals the footer's top-level count, and the first five values equal the file's own.
- T1 (kv-zone/zone=folder): count 3 against footer 3: id UBIGINT, geometry GEOMETRY, zone VARCHAR. First five of zone are `col0-row0 | col0-row1 | col0-row2 | col0-row3 | col0-row4`, equal to the file's own (Utf8).
- T2 (ZONE=folder): the same as T1.
- T3 (id=7): count 2 against footer 2: id UBIGINT, geometry GEOMETRY. First five of id are `0 | 1 | 2 | 3 | 4`, equal to the file's own (UInt64).
- T4 (geometry=a): count 2 against footer 2: id UBIGINT, geometry GEOMETRY.
  - DuckDB's first five of geometry are POLYGON values, as in the plain control.
  - The file's own are Binary WKB.
  - The two forms differ because DuckDB reads the Binary as GEOMETRY. They are not the folder value `a`.
- T5 (bbox=a): count 3 against footer 3: id UBIGINT, geometry GEOMETRY, bbox STRUCT(xmin DOUBLE, ...). First five of bbox are the struct values `{'xmin': 2600000.0, ...}`, equal to the file's own.
- CC-6 (kv/year=2024, the CC-6 spec; its key column is `year`, which the file does not hold):
  - With the option off: count 3 against footer 3: id, geometry, bbox STRUCT. There is no `year`. DuckDB's own query for `year` gives a Binder Error, and the file has no such column.
  - Control, default read: count 4 against footer 3: id UBIGINT, geometry GEOMETRY, bbox STRUCT, year BIGINT appended. First five of year are `2024 | 2024 | 2024 | 2024 | 2024`; the file has no such column.

**(b) Default read, the key folder above the parent: fixtures2/kv-deep/zone=folder/sub/f.parquet**
- DESCRIBE count 3 against footer 3: id UBIGINT, geometry GEOMETRY, zone VARCHAR.
- DuckDB's first five of zone are `folder` x5. The file's own are `col0-row0 | ... | col0-row4`. So a key folder above the parent replaces the values too.
- Engine open (Dataset::open_cancellable with no declared identity): Ok.
  - Resident names are id, geometry, zone, with types UInt64, Binary, Utf8. covering is_some=false.
  - stream_with_cancel emits id and geometry only.
  - Projected canvas read of zone: `folder` x5. Publish read of zone: `folder` x5.
  - 10 rows each.

**(c) Declared identity on T1's fixture**
- The probe opened part 1's file, fixtures/kv-zone/zone=folder/f.parquet, read only.
- I passed `IdentityDeclaration::new("id", "probe-tester", "2026-12-03T00:00:00Z")` from spatial_engine, with skip_uniqueness_check=false. That is the form the kernel's host_minted_identity_declaration builds: the wire column, then by and at.
- The kernel mints by from its host attribution and at from the clock. Mine are free text.
- Dataset::open_cancellable(path, None, Some(declaration), ...) gave Ok.
  - Resident names are id, geometry, zone, with types UInt64, Binary, Utf8. covering is_some=false.
  - Projected canvas read of zone: `folder` x5. Publish read of zone: `folder` x5.
  - 10 rows each.
- The declared identity was admitted. The id column is the file's own and is unique, since the key does not touch it in T1.

**Holds**

| Hold | Exit | Duration | df before | df after |
|---|---|---|---|---|
| Build, first try (p-03) | 97 | WAIT_TIMEOUT after the 120-minute queue wait; no log | C: 43498 MB free, D: 42178 | C: 43370, D: 42178 |
| Build 2 (p-03b) | 101 | cargo error E0762 in my part2.rs | C: about 43363, D: 42178 | C: 43363, D: 42178 |
| Build 3 (p-03c) | 0 | cargo reports 11.03s | C: 43363, D: 42178 | C: 43361, D: 42178 |
| Run | 0 | not recorded | C: 43361, D: 42178 | C: 43361, D: 42049 |

- Hold shape: cd to the crate, `powershell.exe -NoProfile -ExecutionPolicy Bypass -File <profile>/Development/Claude/machine/machine.ps1 hold shared -Project SpatialIDE -What "open-path probe part 2: build" -Minutes 20 -MaxWaitMinutes 120 && CARGO_TARGET_DIR=D:/wt-targets/probe-openpath TMP=D:/wt-data/probe-openpath/tmp TEMP=D:/wt-data/probe-openpath/tmp cargo build --bin part2 > <log> 2>&1 ; rc=$? ; powershell.exe ... machine.ps1 release -Project SpatialIDE ; exit $rc`.
- The run hold used `-What "open-path probe part 2: run" -Minutes 15` and runs D:/wt-targets/probe-openpath/debug/part2.exe, to D:/wt-data/probe-openpath/p-04-run2.log. The df figures marked "about" were read just before the hold.
- Only the build hold's cargo time (11.03s) is a recorded build duration. The build total is within the 20-minute bound.

**Departures and stops**
1. The first part2.rs had a backslash typo. A character literal `'\'` came out unterminated (E0762). I fixed it in the scratch crate alone, as the coordinator allowed, and rebuilt.
2. The first build hold ended with exit code 97 and I reported and stopped, as the brief says. The rerun was the coordinator's instruction.
3. part2.rs carries an unused leftover function, `bind_old`, which produces one compiler warning.
4. In (c) I used part 1's fixture path, read only, and did not write it again.
5. Part 1's src/main.rs, its fixtures and its logs were not changed. Cargo.toml is unchanged, because cargo auto-discovers src/bin/part2.rs. The scratch Cargo.lock may have been touched by the build, as in part 1.
6. Logs: p-03b-build2.log (the failed build) and p-03c-build2.log (the good build) both exist. No p-03-build2.log was ever created, because the first hold timed out before cargo started.

**src/bin/part2.rs, whole** (D:/wt-data/probe-openpath/probe/src/bin/part2.rs)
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

use spatial_engine::{CancelToken, Dataset, IdentityDeclaration, PoolConfig, ViewportQuery};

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

fn bind_old(path: &str, clash: &str) {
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
    engine_open_with(path, clash, label, None)
}

fn engine_open_with(path: &Path, clash: &str, label: &str, decl: Option<IdentityDeclaration>) {
    println!("  ENGINE open [{label}] = Dataset::open_cancellable(path, None, decl, &CancelToken::new(), PoolConfig::default())");
    match Dataset::open_cancellable(path, None, decl, &CancelToken::new(), PoolConfig::default()) {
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

fn cut(s: String) -> String {
    if s.len() > 40 { format!("{}...", &s[..40]) } else { s }
}

fn bind(path: &str, clash: &str, hive_false: bool) {
    let opt = if hive_false { ", hive_partitioning = false" } else { "" };
    println!("  read mode: read_parquet('<path>'{opt})");
    let conn = duckdb::Connection::open_in_memory().unwrap();
    let q = format!("DESCRIBE SELECT * FROM read_parquet('{path}'{opt})");
    let mut stmt = conn.prepare(&q).unwrap();
    let rows: Vec<(String, String)> = stmt
        .query_map([], |r| Ok((r.get::<_, String>(0)?, r.get::<_, String>(1)?)))
        .unwrap()
        .map(|x| x.unwrap())
        .collect();
    let rdr = SerializedFileReader::new(std::fs::File::open(path).unwrap()).unwrap();
    let root = rdr.metadata().file_metadata().schema_descr().root_schema().clone();
    let fnames: Vec<String> = root.get_fields().iter().map(|f| f.name().to_string()).collect();
    println!("  DESCRIBE count={} ; footer top-level count={}", rows.len(), fnames.len());
    for (i, (n, t)) in rows.iter().enumerate() {
        println!("    {i}: {n:?} {}", cut(t.clone()));
    }
    println!("  footer names={fnames:?}");
    let sel = format!("SELECT CAST(\"{clash}\" AS VARCHAR) FROM read_parquet('{path}'{opt}) LIMIT 5");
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

fn main() {
    let root = PathBuf::from("D:/wt-data/probe-openpath/fixtures2");
    println!("=== (a) hive_partitioning = false ===");
    let cases: Vec<(&str, Shape, &str, &str)> = vec![
        ("T1", Shape::Zone, "kv-zone/zone=folder", "zone"),
        ("T2", Shape::Zone, "kv-zone-upper/ZONE=folder", "zone"),
        ("T3", Shape::Std, "kv-id/id=7", "id"),
        ("T4", Shape::Std, "kv-geom/geometry=a", "geometry"),
        ("T5", Shape::Bbox, "kv-bbox/bbox=a", "bbox"),
        ("CC-6", Shape::Bbox, "kv/year=2024", "year"),
    ];
    for (tag, shape, folder, clash) in &cases {
        let path = root.join(folder).join("f.parquet");
        write(&path, *shape);
        let p = path.to_string_lossy().replace('\\', "/");
        println!("\n--- {tag}: {p} (key column {clash:?}) ---");
        bind(&p, clash, true);
        if *tag == "CC-6" {
            println!("  CONTROL (default read) for CC-6:");
            bind(&p, clash, false);
        }
    }

    println!("\n=== (b) default read, key folder above the parent ===");
    let path = root.join("kv-deep/zone=folder/sub/f.parquet");
    write(&path, Shape::Zone);
    let p = path.to_string_lossy().replace('\\', "/");
    println!("--- {p} ---");
    bind(&p, "zone", false);
    engine_open(&path, "zone", "deep");

    println!("\n=== (c) declared identity on T1's fixture (part 1's file, read only) ===");
    let t1 = PathBuf::from("D:/wt-data/probe-openpath/fixtures/kv-zone/zone=folder/f.parquet");
    println!("  declared: IdentityDeclaration::new(\"id\", \"probe-tester\", \"2026-12-03T00:00:00Z\") (skip_uniqueness_check=false, as the kernel's host_minted_identity_declaration builds it; by/at are free text here)");
    engine_open_with(&t1, "zone", "declared", Some(IdentityDeclaration::new("id", "probe-tester", "2026-12-03T00:00:00Z")));
}
```

Cargo.toml: no change since part 1. Files: D:/wt-data/probe-openpath/p-03b-build2.log, p-03c-build2.log, p-04-run2.log, probe/src/bin/part2.rs, fixtures2/.
