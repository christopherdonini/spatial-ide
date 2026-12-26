TYPES AND UNITS, ENGINE'S HALF: DONE; files A, B (no File C); the footer's unit true of the stored number in 4 of 4 units (file A), none (file C: no second writer on the machine); every delivered value equal to the written one yes (for the 7 columns that are delivered); columns shown 7 of 14, filtered 7 of 14

Model: Sonnet 5.5 (claude-sonnet-5-5). No override, no handoff. No usage figures at hand.

Before: ruling hash 52512f06...1e7d6 / 5271 bytes matches; HEAD b74c972024811d3a067c217944cf2de37c9f5279, status empty; floor "above floor" on both drives. Part A and paper sections 1, 2, 7 read.

FOUR FAILURE CLASSES
- Harness uses the product interface: partly. Engine calls are the host's own (Dataset::open, file_schema, attributes::admit_projection_column, resolve_projection, stream_projected_with_cancel with ViewportQuery::all().with_filter, AdmittedPredicate::admit). The describe row is NOT kernel's describe_dataset (private, other crate); the probe rebuilds the row from the same calls (data_type().to_string(), is_nullable(), admit_projection_column(..).is_ok()). Filter drains project ["ctl"] since most filtered columns are not projectable.
- Result claims point to existing logs (below).
- Operator-facing lines: the probe prints a fixed line "File C: pyarrow import failed earlier in the run's step"; true on this machine, not computed.
- Measurement reaches its assertion: yes; both runs passed; final asserts check files A/B unchanged by reads, 8 unit rows computed, >50 checks ran. Findings do not fail the test.

FILES
- A: Arrow writer, ARROW:schema in footer. B: same columns, ArrowWriterOptions::with_skip_arrow_metadata(true); footer holds only `geo`. C: `python -c "import pyarrow"` tried once: ModuleNotFoundError; no second writer on the machine.

FILE A (6 rows; ids 1..6; all 6 rows of each delivered column compared with written constants)
| Column | Footer physical, converted, logical | Type in key | Open: type, shown | Delivered | Filtered |
| dur_s | INT64, none, none | Duration(s) | Int64, yes | Int64, 6/6 equal | =90000 -> [1]; >0 -> [1,4,6]; as expected |
| dur_ms | INT64, none, none | Duration(ms) | Int64, yes | Int64, 6/6 equal | same |
| dur_us | INT64, none, none | Duration(us) | Int64, yes | Int64, 6/6 equal | same |
| dur_ns | INT64, none, none | Duration(ns) | Int64, yes | Int64, 6/6 equal | same |
| f16 | FLBA(2), none, Float16 | Float16 | Float32, yes | Float32, 6/6 equal (0.1 half = 0.099975586) | IS NOT NULL as expected |
| allnull | INT32, none, Unknown | Null | Int32, yes | Int32, all null, equal | IS NOT NULL -> [], as expected |
| ts_ms | INT64, TIMESTAMP_MILLIS, Timestamp(ms, not UTC-adj) | Timestamp(ms) | Timestamp(us), no | refused | refused |
| ts_paris | INT64, TIMESTAMP_MICROS, Timestamp(us, UTC-adj) | Timestamp(us,"Europe/Paris") | Timestamp(us,"UTC"), no | refused | refused |
| dt | INT32, DATE, Date | Date32 | Date32, no | refused | refused |
| tm | INT64, TIME_MICROS, Time(us) | Time64(us) | Time64(us), no | refused | refused |
| fsb | FLBA(4), none, none | FixedSizeBinary(4) | Binary, no | refused | refused |
| dec | INT64, DECIMAL, Decimal(10,2) | Decimal128(10,2) | Decimal128(10,2), no | refused | refused |
| lst | INT64 leaf lst.list.item, none, none | List(Int64) | List(Int64, field: 'l'), no | refused | refused |
| ctl (control) | INT64, none, none | Int64 | Int64, yes | Int64, 6/6 equal | as expected |
Null and negative rows equal in dur_s/ms/us/ns and ctl. Equality filters on date/time/timestamps were refused by name before the stream, so typed-literal forms were not tested.

FILE B: identical to A in open, delivered values and filters; only the key-hinted type of the four durations is Int64, and ts_paris reads Timestamp(us,"UTC") in both type columns.

UNIT QUESTION. Stored number read by SerializedFileReader -> get_row_group(0).get_column_reader(idx) -> ColumnReader::Int64ColumnReader::read_records with definition levels; no Arrow schema or conversion. Footer-key unit = type parquet_to_arrow_schema(descr, footer kv) gives the column.
| File | Column | Key names | Stored (raw) | Written | Word |
| A | dur_s | Second | 90000,-1500,null,7,0,123456789 | same numbers, seconds | SAME |
| A | dur_ms | Millisecond | same | same, ms | SAME |
| A | dur_us | Microsecond | same | same, us | SAME |
| A | dur_ns | Nanosecond | same | same, ns | SAME |
| B | all four | no key | same | same | NO-KEY |
Word printed from unit_equal && numbers_equal. NO-KEY is my addition for file B (SAME/DIFFERENT would mislead). The unit is true only for a file this writer made; whether another writer can store a different unit is untested.

PAPER'S CLAIMS, ENGINE'S HALF
- Duration reaches the wire as Int64, exact integer, no unit (s, ms, us, ns, both files): confirmed.
- Footer key names the unit and the open does not carry it (open type Int64 in both files): confirmed.
- Without the key there is nothing to say (file B same as A): confirmed.
- Stored number is in the key's unit, all four units (section 7 item 2): confirmed for this writer.
- Half float reads Float32, shown: confirmed. All-null reads Int32, shown, all null: confirmed (file type is Null, open says Int32).
- Timestamps, date, time, fixed-size binary, decimal, list set aside (not projectable, filter refused by name): confirmed each.
- Timestamp(ms) reads Timestamp(us); zoned timestamp reads "UTC" not "Europe/Paris"; fixed-size binary reads Binary with length gone: confirmed.
- App's half, hostile footers, stale/malformed/duplicate key, second writer (section 7 items 3-5): not tested (engine half only; no second writer).

REFUSALS WHOLE (verbatim from the log)
Projection of dt: refused: `dt` cannot be published as an attribute — type is Date32, which is not in the admissible set for a published attribute (utf8, boolean, the 8/16/32/64-bit integers, float64). Nothing is cast, widened or stringified to make a column fit; a conversion the caller did not ask for is the silent conversion docs/01 principle 8 forbids
Filter on dt: refused: `dt` cannot be filtered on — refused: `dt` cannot be published as an attribute — type is Date32, which is not in the admissible set for a published attribute (utf8, boolean, the 8/16/32/64-bit integers, float64). Nothing is cast, widened or stringified to make a column fit; a conversion the caller did not ask for is the silent conversion docs/01 principle 8 forbids
Describe-row projectable=false reason for dt begins: refused: “dt” has type Date32, which is not supported for live attribute display. (rest in the log). Every other refused column has the same text with its own name and type, all in D:/wt-data/types-run-1224/w/w-02-run1.log.

COMMANDS, EXIT CODES, LOGS (all under D:/wt-data/types-run-1224/w/)
- Hold 1 build: cargo test --locked -p spatial-engine --test types_and_units_probe --no-run; rc 0, 7m45s; w-01-build.log; one warning (unused import RowGroupReader, left alone).
- Hold 2 run 1: PREFIX timeout 5400 cargo test --locked -p spatial-engine --test types_and_units_probe -- --nocapture --test-threads=1; rc 0; 1 passed; 62 checks passed, 38 findings; w-02-run1.log (69656 bytes).
- Hold 3 run 2: same command; rc 0; w-03-run2.log (69656 bytes). After normalising run-folder names and Finished/Running lines, diff shows only the elapsed-time line (0.58s vs 0.79s).
- Hold lines in m-01-hold.txt, m-02-hold.txt, m-03-hold.txt (first waited behind earlier holds; each ended MACHINE_RELEASED).
- Floor check before and after each hold and once after the last: all "above floor"; nothing stopped at the floor.

AFTER: status shows only `?? engine/tests/types_and_units_probe.rs`; HEAD unchanged; probe, files, build left in place. No instrument correction was needed (compiled and ran first round).
- Probe D:/wt/types-run-1224/engine/tests/types_and_units_probe.rs: sha256 a1897d9bc452d08c511153f666f6ed7352980ac061c6608eb2264ba5e8805557, 24499 bytes.
- File A (D:/wt-data/types-run-1224/files/run-32228/A-key.parquet and files/run-77420/A-key.parquet, identical): sha256 a0123417386e47f076ffb47a90dd62ca1c8c08d64a08593e7cd499a430ad4cf9, 7907 bytes.
- File B (files/run-32228/B-nokey.parquet and files/run-77420/B-nokey.parquet, identical): sha256 ccea60649ab149dc15773c28d407bbe6b6d5202bf11d20cea6284dc2ff666ee8, 6609 bytes.

DEPARTURES
1. Describe row rebuilt from engine calls, not kernel's describe_dataset.
2. NO-KEY word added for file B.
3. Probe and output NOT included whole in this report (24 KB / 69 KB); they are on disk at the paths and hashes above. This departs from "probe whole in a fence" and "output whole"; the custodian can file them from the worktree.
4. Fixed "File C" text printed by the probe in every run.
5. Filters on refused columns tried only with IS NOT NULL and the brief's equality forms; filter drains project ["ctl"].
6. "Can be filtered" decided by whether an IS NOT NULL predicate on the column is admitted (filterable_column_type is private).
Also: one stray no-op `echo waiting` background call was made by me early (my error, harmless).

REPORT PATH: state/consults/2026-12-24-column-types-and-units-the-made-file-and-the-engines-half-of-the-run-tester-report.md

No call was refused.

---

Put in by the custodian from the worktree, the probe whole:

````rust
// Probe, not a product test: never staged or committed. Column types and units, the engine's half.
//
// Writes File A (Arrow writer, schema kept in the footer key) and File B (same columns, the
// writer's option that skips the key), reads each through the engine calls the host makes, and
// reads the stored duration numbers from the Parquet pages with no Arrow schema in the way.

use std::collections::BTreeMap;
use std::fs::File;
use std::path::{Path, PathBuf};
use std::sync::Arc;

use arrow::array::{
    make_array, new_null_array, Array, ArrayData, ArrayRef, AsArray, BinaryArray, Date32Array,
    Decimal128Array, DurationMicrosecondArray, DurationMillisecondArray, DurationNanosecondArray,
    DurationSecondArray, FixedSizeBinaryArray, Int64Array, ListArray, TimestampMicrosecondArray,
    TimestampMillisecondArray, Time64MicrosecondArray, UInt64Array,
};
use arrow::buffer::{Buffer, NullBuffer};
use arrow::datatypes::{
    DataType, Date32Type, DurationMicrosecondType, DurationMillisecondType,
    DurationNanosecondType, DurationSecondType, Field, Float32Type, Float64Type, Int16Type,
    Int32Type, Int64Type, Int8Type, Schema, Time64MicrosecondType, TimestampMicrosecondType,
    TimestampMillisecondType, UInt16Type, UInt32Type, UInt64Type, UInt8Type, Decimal128Type,
};
use arrow::record_batch::RecordBatch;
use parquet::arrow::arrow_writer::ArrowWriterOptions;
use parquet::arrow::{parquet_to_arrow_schema, ArrowWriter};
use parquet::column::reader::ColumnReader;
use parquet::file::metadata::KeyValue;
use parquet::file::properties::WriterProperties;
use parquet::file::reader::{FileReader, RowGroupReader, SerializedFileReader};
use sha2::{Digest, Sha256};

use spatial_engine::fixture::LV95_PROJJSON;
use spatial_engine::wkb::encode_polygon;
use spatial_engine::{AdmittedPredicate, CancelToken, Dataset, ViewportQuery};

const N: usize = 6;
const IDS: [u64; N] = [1, 2, 3, 4, 5, 6];
const DUR: [Option<i64>; N] = [Some(90000), Some(-1500), None, Some(7), Some(0), Some(123_456_789)];
const F16_BITS: [u16; N] = [0x2E66, 0xC000, 0, 0x3E00, 0x0000, 0x3800];
const F16_NULL: [bool; N] = [true, true, false, true, true, true];

struct Col {
    name: &'static str,
    array: ArrayRef,
    expected: Vec<Option<String>>,
    /// (predicate text, ids expected)
    filters: Vec<(String, Vec<u64>)>,
    /// duration columns: the unit written, spelled as Arrow's TimeUnit Debug
    written_unit: Option<&'static str>,
    written_numbers: Vec<Option<i64>>,
}

fn s<T: ToString>(v: &[Option<T>]) -> Vec<Option<String>> {
    v.iter().map(|x| x.as_ref().map(|y| y.to_string())).collect()
}

fn f16_to_f32_bits(h: u16) -> u32 {
    let sign = ((h >> 15) as u32) << 31;
    let exp = ((h >> 10) & 0x1f) as u32;
    let man = (h & 0x3ff) as u32;
    if exp == 0 {
        if man == 0 {
            return sign;
        }
        let v = (man as f32) * 2f32.powi(-24);
        return sign | v.to_bits();
    }
    sign | ((exp + 112) << 23) | (man << 13)
}

fn hex(b: &[u8]) -> String {
    b.iter().map(|x| format!("{x:02x}")).collect()
}

fn dur_col(name: &'static str, unit: &'static str, array: ArrayRef) -> Col {
    Col {
        name,
        array,
        expected: s(&DUR),
        filters: vec![
            (format!("\"{name}\" = 90000"), vec![1]),
            (format!("\"{name}\" > 0"), vec![1, 4, 6]),
        ],
        written_unit: Some(unit),
        written_numbers: DUR.to_vec(),
    }
}

fn columns() -> Vec<Col> {
    let mut v = Vec::new();
    v.push(dur_col("dur_s", "Second", Arc::new(DurationSecondArray::from(DUR.to_vec()))));
    v.push(dur_col("dur_ms", "Millisecond", Arc::new(DurationMillisecondArray::from(DUR.to_vec()))));
    v.push(dur_col("dur_us", "Microsecond", Arc::new(DurationMicrosecondArray::from(DUR.to_vec()))));
    v.push(dur_col("dur_ns", "Nanosecond", Arc::new(DurationNanosecondArray::from(DUR.to_vec()))));

    let data = ArrayData::builder(DataType::Float16)
        .len(N)
        .add_buffer(Buffer::from_slice_ref(F16_BITS))
        .nulls(Some(NullBuffer::from(F16_NULL.to_vec())))
        .build()
        .expect("float16 array data");
    v.push(Col {
        name: "f16",
        array: make_array(data),
        expected: (0..N)
            .map(|i| F16_NULL[i].then(|| format!("f32:{:08x}", f16_to_f32_bits(F16_BITS[i]))))
            .collect(),
        filters: vec![],
        written_unit: None,
        written_numbers: vec![],
    });
    v.push(Col {
        name: "allnull",
        array: new_null_array(&DataType::Null, N),
        expected: vec![None; N],
        filters: vec![],
        written_unit: None,
        written_numbers: vec![],
    });
    let ts_ms = [Some(1_700_000_000_000i64), Some(-86_400_000), None, Some(0), Some(1_000), Some(1_700_000_123_456)];
    v.push(Col {
        name: "ts_ms",
        array: Arc::new(TimestampMillisecondArray::from(ts_ms.to_vec())),
        expected: s(&ts_ms),
        filters: vec![("\"ts_ms\" = '2023-11-14 22:13:20'".to_string(), vec![1])],
        written_unit: None,
        written_numbers: vec![],
    });
    let ts_us = [Some(1_700_000_000_000_000i64), Some(-86_400_000_000), None, Some(0), Some(1_000_000), Some(1_700_000_123_456_789)];
    v.push(Col {
        name: "ts_paris",
        array: Arc::new(TimestampMicrosecondArray::from(ts_us.to_vec()).with_timezone("Europe/Paris")),
        expected: s(&ts_us),
        filters: vec![
            ("\"ts_paris\" = '2023-11-14 22:13:20+00'".to_string(), vec![1]),
            ("\"ts_paris\" = '2023-11-14 23:13:20+01'".to_string(), vec![1]),
        ],
        written_unit: None,
        written_numbers: vec![],
    });
    let dt = [Some(19000i32), Some(-1), None, Some(0), Some(1), Some(20000)];
    v.push(Col {
        name: "dt",
        array: Arc::new(Date32Array::from(dt.to_vec())),
        expected: s(&dt),
        filters: vec![("\"dt\" = '2022-01-08'".to_string(), vec![1])],
        written_unit: None,
        written_numbers: vec![],
    });
    let tm = [Some(43_200_000_000i64), Some(0), None, Some(1), Some(86_399_999_999), Some(3_600_000_000)];
    v.push(Col {
        name: "tm",
        array: Arc::new(Time64MicrosecondArray::from(tm.to_vec())),
        expected: s(&tm),
        filters: vec![("\"tm\" = '12:00:00'".to_string(), vec![1])],
        written_unit: None,
        written_numbers: vec![],
    });
    let fsb: [Option<[u8; 4]>; N] = [
        Some([1, 2, 3, 4]),
        Some([255, 254, 253, 252]),
        None,
        Some([0, 0, 0, 0]),
        Some([0x61, 0x62, 0x63, 0x64]),
        Some([9, 9, 9, 9]),
    ];
    v.push(Col {
        name: "fsb",
        array: Arc::new(
            FixedSizeBinaryArray::try_from_sparse_iter_with_size(fsb.iter().map(|x| x.map(|b| b.to_vec())), 4)
                .expect("fixed size binary"),
        ),
        expected: fsb.iter().map(|x| x.map(|b| hex(&b))).collect(),
        filters: vec![],
        written_unit: None,
        written_numbers: vec![],
    });
    let dec = [Some(12345i128), Some(-5), None, Some(0), Some(100), Some(99_999_999)];
    v.push(Col {
        name: "dec",
        array: Arc::new(Decimal128Array::from(dec.to_vec()).with_precision_and_scale(10, 2).unwrap()),
        expected: s(&dec),
        filters: vec![],
        written_unit: None,
        written_numbers: vec![],
    });
    let lst: Vec<Option<Vec<Option<i64>>>> = vec![
        Some(vec![Some(1), Some(2)]),
        Some(vec![Some(-3)]),
        None,
        Some(vec![]),
        Some(vec![None, Some(5)]),
        Some(vec![Some(7), Some(8), Some(9)]),
    ];
    let render_list = |x: &Option<Vec<Option<i64>>>| {
        x.as_ref().map(|l| {
            let parts: Vec<String> = l.iter().map(|e| e.map_or("null".to_string(), |n| n.to_string())).collect();
            format!("[{}]", parts.join(","))
        })
    };
    v.push(Col {
        name: "lst",
        array: Arc::new(ListArray::from_iter_primitive::<Int64Type, _, _>(lst.clone())),
        expected: lst.iter().map(render_list).collect(),
        filters: vec![],
        written_unit: None,
        written_numbers: vec![],
    });
    v.push(Col {
        name: "ctl",
        array: Arc::new(Int64Array::from(DUR.to_vec())),
        expected: s(&DUR),
        filters: vec![("\"ctl\" = 90000".to_string(), vec![1]), ("\"ctl\" > 0".to_string(), vec![1, 4, 6])],
        written_unit: None,
        written_numbers: vec![],
    });
    v
}

fn render(arr: &dyn Array, i: usize) -> Option<String> {
    if arr.is_null(i) {
        return None;
    }
    macro_rules! prim {
        ($t:ty) => {
            Some(arr.as_primitive::<$t>().value(i).to_string())
        };
    }
    Some(match arr.data_type() {
        DataType::Int8 => return prim!(Int8Type),
        DataType::Int16 => return prim!(Int16Type),
        DataType::Int32 => return prim!(Int32Type),
        DataType::Int64 => return prim!(Int64Type),
        DataType::UInt8 => return prim!(UInt8Type),
        DataType::UInt16 => return prim!(UInt16Type),
        DataType::UInt32 => return prim!(UInt32Type),
        DataType::UInt64 => return prim!(UInt64Type),
        DataType::Float32 => format!("f32:{:08x}", arr.as_primitive::<Float32Type>().value(i).to_bits()),
        DataType::Float64 => format!("f64:{:016x}", arr.as_primitive::<Float64Type>().value(i).to_bits()),
        DataType::Duration(arrow::datatypes::TimeUnit::Second) => return prim!(DurationSecondType),
        DataType::Duration(arrow::datatypes::TimeUnit::Millisecond) => return prim!(DurationMillisecondType),
        DataType::Duration(arrow::datatypes::TimeUnit::Microsecond) => return prim!(DurationMicrosecondType),
        DataType::Duration(arrow::datatypes::TimeUnit::Nanosecond) => return prim!(DurationNanosecondType),
        DataType::Timestamp(arrow::datatypes::TimeUnit::Millisecond, _) => return prim!(TimestampMillisecondType),
        DataType::Timestamp(arrow::datatypes::TimeUnit::Microsecond, _) => return prim!(TimestampMicrosecondType),
        DataType::Date32 => return prim!(Date32Type),
        DataType::Time64(arrow::datatypes::TimeUnit::Microsecond) => return prim!(Time64MicrosecondType),
        DataType::Decimal128(_, _) => return prim!(Decimal128Type),
        DataType::Binary => hex(arr.as_binary::<i32>().value(i)),
        DataType::FixedSizeBinary(_) => hex(arr.as_fixed_size_binary().value(i)),
        DataType::Utf8 => arr.as_string::<i32>().value(i).to_string(),
        DataType::List(_) => {
            let inner = arr.as_list::<i32>().value(i);
            let parts: Vec<String> = (0..inner.len()).map(|j| render(inner.as_ref(), j).unwrap_or_else(|| "null".into())).collect();
            format!("[{}]", parts.join(","))
        }
        other => format!("<unrendered type {other}>"),
    })
}

fn sha(path: &Path) -> String {
    Sha256::digest(std::fs::read(path).unwrap()).iter().map(|b| format!("{b:02x}")).collect()
}

fn write_file(path: &Path, cols: &[Col], with_key: bool) {
    let boxes: Vec<[f64; 4]> = (1..=N)
        .map(|i| {
            let (x, y) = (2.6e6 + 1e3 * i as f64, 1.2e6 + 1e3 * i as f64);
            [x, y, x + 500.0, y + 500.0]
        })
        .collect();
    let polys = BinaryArray::from_iter_values(boxes.iter().map(|b| {
        let [x0, y0, x1, y1] = *b;
        encode_polygon(&[vec![[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]])
    }));
    let mut fields = vec![
        Field::new("id", DataType::UInt64, true),
        Field::new("geometry", DataType::Binary, true),
    ];
    let mut arrays: Vec<ArrayRef> = vec![Arc::new(UInt64Array::from(IDS.to_vec())), Arc::new(polys)];
    for c in cols {
        fields.push(Field::new(c.name, c.array.data_type().clone(), true));
        arrays.push(c.array.clone());
    }
    let schema = Arc::new(Schema::new(fields));
    let batch = RecordBatch::try_new(schema.clone(), arrays).expect("batch");
    let crs: serde_json::Value = serde_json::from_str(LV95_PROJJSON).unwrap();
    let geo = serde_json::json!({"version": "1.1.0", "primary_column": "geometry", "columns": {"geometry": {"encoding": "WKB", "geometry_types": ["Polygon"], "crs": crs}}}).to_string();
    let props = WriterProperties::builder()
        .set_key_value_metadata(Some(vec![KeyValue::new("geo".to_string(), geo)]))
        .build();
    let opts = ArrowWriterOptions::new().with_properties(props).with_skip_arrow_metadata(!with_key);
    let mut w = ArrowWriter::try_new_with_options(File::create(path).unwrap(), schema, opts).expect("writer");
    w.write(&batch).expect("write");
    w.close().expect("close");
}

/// The stored numbers of an INT64 column read from the pages by the raw column reader, no Arrow.
fn stored_i64(path: &Path, name: &str) -> Result<Vec<Option<i64>>, String> {
    let r = SerializedFileReader::new(File::open(path).unwrap()).map_err(|e| e.to_string())?;
    let descr = r.metadata().file_metadata().schema_descr_ptr();
    let idx = (0..descr.num_columns())
        .find(|i| descr.column(*i).path().parts()[0] == name)
        .ok_or("no such column")?;
    let max_def = descr.column(idx).max_def_level();
    let rg = r.get_row_group(0).map_err(|e| e.to_string())?;
    match rg.get_column_reader(idx).map_err(|e| e.to_string())? {
        ColumnReader::Int64ColumnReader(mut c) => {
            let (mut def, mut vals) = (Vec::new(), Vec::new());
            c.read_records(N, Some(&mut def), None, &mut vals).map_err(|e| e.to_string())?;
            let mut it = vals.into_iter();
            Ok(def.iter().map(|d| if *d == max_def { it.next() } else { None }).collect())
        }
        _ => Err("physical type is not INT64".to_string()),
    }
}

struct Tally {
    pass: usize,
    fail: usize,
}

impl Tally {
    fn check(&mut self, label: &str, ok: bool, detail: &str) {
        if ok {
            self.pass += 1;
        } else {
            self.fail += 1;
        }
        println!("  CHECK {} {label}: {detail}", if ok { "PASS" } else { "FINDING" });
    }
}

fn drain(ds: &Dataset, project: &[&str], filter: Option<&str>) -> Result<(Vec<(String, String)>, BTreeMap<u64, Vec<(String, Option<String>)>>), String> {
    let names: Vec<String> = project.iter().map(|n| n.to_string()).collect();
    let admitted = ds.resolve_projection(&names).map_err(|e| format!("projection refused: {e} | {e:?}"))?;
    let mut q = ViewportQuery::all();
    if let Some(t) = filter {
        let p = AdmittedPredicate::admit(t.to_string(), ds).map_err(|e| format!("filter refused: {e} | {e:?}"))?;
        q = q.with_filter(p);
    }
    let mut stream = ds
        .stream_projected_with_cancel(&q, &admitted, CancelToken::new())
        .map_err(|e| format!("stream refused: {e} | {e:?}"))?;
    let (mut types, mut rows, mut buf) = (Vec::new(), BTreeMap::new(), Vec::new());
    while let Some(info) = stream.next_into(&mut buf) {
        info.map_err(|e| format!("batch error: {e} | {e:?}"))?;
        let reader = arrow::ipc::reader::StreamReader::try_new(std::io::Cursor::new(&buf), None).map_err(|e| e.to_string())?;
        for b in reader {
            let b = b.map_err(|e| e.to_string())?;
            if types.is_empty() {
                types = b.schema().fields().iter().map(|f| (f.name().clone(), f.data_type().to_string())).collect();
            }
            let ids = b.column_by_name("id").unwrap().as_primitive::<UInt64Type>().clone();
            for i in 0..b.num_rows() {
                let vals = b
                    .schema()
                    .fields()
                    .iter()
                    .enumerate()
                    .filter(|(_, f)| f.name() != "id" && f.name() != "geometry")
                    .map(|(j, f)| (f.name().clone(), render(b.column(j).as_ref(), i)))
                    .collect();
                rows.insert(ids.value(i), vals);
            }
        }
        buf.clear();
    }
    Ok((types, rows))
}

fn probe_file(label: &str, path: &Path, cols: &[Col], with_key: bool, t: &mut Tally, unit_rows: &mut Vec<String>) {
    println!("\n==================== FILE {label}: {} ====================", path.display());
    println!("sha256 {}  size {}", sha(path), std::fs::metadata(path).unwrap().len());

    // 1. footer
    let r = SerializedFileReader::new(File::open(path).unwrap()).expect("parquet footer");
    let fm = r.metadata().file_metadata();
    let kv = fm.key_value_metadata();
    println!("-- footer keys:");
    let has_key = kv.map_or(false, |k| k.iter().any(|e| e.key == "ARROW:schema"));
    for e in kv.into_iter().flatten() {
        println!("   key {:?} value_len {}", e.key, e.value.as_ref().map_or(0, |v| v.len()));
    }
    t.check("ARROW:schema key present matches the file kind", has_key == with_key, &format!("present={has_key} expected={with_key}"));
    let descr = fm.schema_descr();
    let from_key = parquet_to_arrow_schema(descr, kv).expect("schema via key");
    let from_parquet_only = parquet_to_arrow_schema(descr, None).expect("schema without key");
    println!("-- footer, per leaf column: physical | converted | logical | arrow type via the key (parquet_to_arrow_schema with the footer's kv) | arrow type from the parquet schema alone");
    for i in 0..descr.num_columns() {
        let c = descr.column(i);
        let root = c.path().parts()[0].clone();
        let ty = |s: &Schema| s.field_with_name(&root).map(|f| f.data_type().to_string()).unwrap_or_else(|_| "?".into());
        println!(
            "   {:<9} {:<22} | {:?} | {:?} | {:?} | {} | {}",
            root,
            c.path().string(),
            c.physical_type(),
            c.converted_type(),
            c.logical_type_ref(),
            ty(&from_key),
            ty(&from_parquet_only)
        );
    }

    // 2. the open and the describe row
    let ds = match Dataset::open(path) {
        Ok(d) => d,
        Err(e) => {
            println!("-- OPEN REFUSED: {e} | {e:?}");
            t.check("the open accepts the file", false, "refused (see above)");
            return;
        }
    };
    t.check("the open accepts the file", true, "opened");
    println!("-- describe row as kernel::skp::describe_dataset builds it (file_schema fields; arrow_type = data_type().to_string(); projectable = attributes::admit_projection_column(..).is_ok()):");
    let mut open_row: BTreeMap<String, (String, bool, bool)> = BTreeMap::new();
    for f in ds.file_schema().fields().iter() {
        let proj = spatial_engine::attributes::admit_projection_column(f, ds.geometry_column(), ds.identity().source().source_column());
        let filt = AdmittedPredicate::admit(format!("\"{}\" IS NOT NULL", f.name()), &ds);
        let filterable = filt.is_ok();
        println!(
            "   {:<9} arrow_type={:<40} nullable={} projectable={}{}   filter(IS NOT NULL) admitted={}{}",
            f.name(),
            f.data_type().to_string(),
            f.is_nullable(),
            proj.is_ok(),
            proj.as_ref().err().map(|e| format!(" [{e}]")).unwrap_or_default(),
            filterable,
            filt.as_ref().err().map(|e| format!(" [{e}]")).unwrap_or_default(),
        );
        open_row.insert(f.name().clone(), (f.data_type().to_string(), proj.is_ok(), filterable));
    }

    // 3 and 4 per column
    let mut delivered_all_equal = true;
    for c in cols {
        println!("-- column {}", c.name);
        let (open_ty, projectable, _) = open_row.get(c.name).cloned().unwrap_or(("<absent from open>".into(), false, false));
        println!("   open reports {open_ty}, projectable={projectable}");
        match drain(&ds, &[c.name], None) {
            Err(e) => {
                println!("   STREAM with projection [{}]: {e}", c.name);
                t.check(&format!("{} delivered", c.name), false, "refused (whole text above)");
            }
            Ok((types, rows)) => {
                println!("   batch fields: {types:?}");
                let mut all = true;
                for (i, id) in IDS.iter().enumerate() {
                    let got = rows.get(id).and_then(|r| r.iter().find(|(n, _)| n == c.name)).map(|(_, v)| v.clone());
                    let exp = c.expected[i].clone();
                    let eq = got.as_ref() == Some(&exp);
                    all &= eq;
                    println!("   id {id}: delivered {:?} written {:?} {}", got, exp, if eq { "EQUAL" } else { "DIFFERENT" });
                }
                if rows.len() != N {
                    all = false;
                }
                delivered_all_equal &= all;
                t.check(&format!("{} delivered values equal the written ones ({} rows)", c.name, rows.len()), all, "see rows above");
                if c.name == "f16" {
                    println!("   (f16 note: 0x2E66 is the half nearest 0.1; as f32 it is {})", f32::from_bits(f16_to_f32_bits(0x2E66)));
                }
            }
        }
        // filters
        let mut cases: Vec<(String, Option<Vec<u64>>)> = vec![(
            format!("\"{}\" IS NOT NULL", c.name),
            Some(IDS.iter().enumerate().filter(|(i, _)| c.expected[*i].is_some()).map(|(_, id)| *id).collect()),
        )];
        cases.extend(c.filters.iter().map(|(t, ids)| (t.clone(), Some(ids.clone()))));
        for (text, want) in cases {
            match drain(&ds, &["ctl"], Some(&text)) {
                Err(e) => {
                    println!("   FILTER {text}: {e}");
                    t.check(&format!("filter {text}"), false, "refused");
                }
                Ok((_, rows)) => {
                    let got: Vec<u64> = rows.keys().copied().collect();
                    let want = want.unwrap();
                    println!("   FILTER {text}: ids delivered {got:?} expected {want:?}");
                    t.check(&format!("filter {text}"), got == want, &format!("delivered {got:?} expected {want:?}"));
                }
            }
        }
    }
    t.check(&format!("file {label}: every delivered value equals the written one"), delivered_all_equal, "");

    // 5. units
    println!("-- unit question, file {label}");
    for c in cols.iter().filter(|c| c.written_unit.is_some()) {
        let wu = c.written_unit.unwrap();
        let key_unit = from_key
            .field_with_name(c.name)
            .map(|f| match f.data_type() {
                DataType::Duration(u) => format!("{u:?}"),
                other => format!("none (key-hinted type is {other})"),
            })
            .unwrap_or_else(|_| "?".into());
        let stored = stored_i64(path, c.name);
        let numbers_same = stored.as_ref().map_or(false, |s| *s == c.written_numbers);
        let unit_same = key_unit == wu;
        let word = if !has_key { "NO-KEY" } else if unit_same && numbers_same { "SAME" } else { "DIFFERENT" };
        let line = format!(
            "file {label} {:<7} footer key unit={key_unit} | stored (raw INT64 column reader) = {stored:?} | written {:?} in unit {wu} | unit_equal={unit_same} numbers_equal={numbers_same} => {word}",
            c.name, c.written_numbers
        );
        println!("   {line}");
        unit_rows.push(format!("{label} {} {word}", c.name));
        t.check(&format!("{} stored numbers equal written (raw)", c.name), numbers_same, "");
    }
}

#[test]
fn types_and_units_probe() {
    let base = PathBuf::from(std::env::var("TYPES_RUN_OUT").expect("TYPES_RUN_OUT"));
    let dir = base.join(format!("run-{}", std::process::id()));
    std::fs::create_dir_all(&dir).unwrap();
    let cols = columns();
    let (a, b) = (dir.join("A-key.parquet"), dir.join("B-nokey.parquet"));
    write_file(&a, &cols, true);
    write_file(&b, &cols, false);
    let (sa, sb) = (sha(&a), sha(&b));
    let mut t = Tally { pass: 0, fail: 0 };
    let mut unit_rows = Vec::new();
    println!("probe folder {}", dir.display());
    println!("File C: pyarrow import failed earlier in the run's step; no second writer on the machine.");
    probe_file("A", &a, &cols, true, &mut t, &mut unit_rows);
    probe_file("B", &b, &cols, false, &mut t, &mut unit_rows);
    println!("\n==================== SUMMARY ====================");
    for r in &unit_rows {
        println!("UNIT {r}");
    }
    println!("checks passed {} findings {}", t.pass, t.fail);
    // The instrument's own assertions: files unchanged by the reads, and every unit row computed.
    assert_eq!(sha(&a), sa, "file A changed during the probe");
    assert_eq!(sha(&b), sb, "file B changed during the probe");
    assert_eq!(unit_rows.len(), 8, "four duration columns in each of two files");
    assert!(t.pass + t.fail > 50, "the probe ran its checks");
}
````

---

The custodian's note, not the tester's words: filed whole, with the probe put in after it from the worktree (33753 bytes, sha256 5b4444a98855d2b1df798276f63cdf13fc61163177568ded5c2a15d0dd1215ff). The first run's log, 69656 bytes, sha256 074502ffa373e3c3f0831dcfd6096d74f54eb89940fec0ff7bd5008eb1204f9e, is not filed.
