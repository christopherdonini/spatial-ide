**A lead, not gate evidence:** by the human's two messages of 2026-12-18 on the second and third batches (`state/directives/2026-12-18-the-humans-message-the-second-batch-of-platform-runs-are-leads-the-wide-decimal-reproduced-g-vi-has-no-node.md`, `state/directives/2026-12-18-the-humans-second-message-on-the-platform-runs-the-wide-decimal-decided-before-the-tag-a-run-an-assessment-one-question.md`) and the advisor's rulings ADV-2026-12-18-35 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-35-the-second-batch-of-platform-runs-leads-g-vi-gets-a-node-the-wide-decimal-s1-v0-2s-items-104-and-105.md`) and ADV-2026-12-18-37 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-37-the-wide-decimal-decided-before-the-tag-a-run-at-release-v0-2-and-main-and-the-architects-assessment.md`), these reports are filed as consults in the way of the day's first batch, and no merge, gate or build waits for them; each is a lead.
*Custodian's filing note (2026-12-18): a Claude Platform session's report, filed under that message and that ruling; a reading and not Authority. By ADV-2026-12-18-35 item 6 its three findings are graded (a decimal wider than 38 digits shown with wrong values S1; a greater-than filter on a float column returning NaN rows S2; type names and units S3), and by ADV-2026-12-18-37 items 3 and 4, which take the place of ADV-2026-12-18-35 item 7, the project's own run at the bundled engine on `release/v0.2` and on main and the architect's reading decide what the human is asked before the tag; this report is a lead and no fact of a form. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts, addresses, paths and figures of the laptop, with every line the screen flagged read, and by a search for the words ADV-2026-12-18-35 item 2 names; one line named the repository owner's account in the clone address the run used; it is masked here to `<owner>` (line 122 of the report as found, the only change to it); none other was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-18/RUN-UNUSUAL-COLUMN-TYPES-2026-12-18.md` (53836 bytes, sha256 a80cdb32a631483c4094e8737d888ae897f161d2712954801b36b09fe9c3213b; modified 2026-12-18T16:34:54Z), named in that folder's INDEX.md as run 5: session sesn_015q4675bQkU9A468RaXDJLt, agent spatial-ide-flake-hunter (claude-opus-5-5, effort high), US$ 2.98 of a US$ 8.00 limit, 1207 s active, ended on end_turn; the INDEX.md as it stood at filing: 5663 bytes, sha256 3153571a33e38622d722732437aea8413514a129f7f27190e27546aed4734035, modified 2026-12-18T17:17:15Z, which also names a handoff file written by the Cowork chat, not filed here.*

---

# Run in a sandbox: unusual column types through filter, colour by and table, 2026-12-18 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-opus-5-5, effort high; agent `spatial-ide-flake-hunter` version 1, system prompt replaced for the session (SYSTEM-OVERRIDE-RUN in REQUESTS.md); this run alone could build and run code, in its own cloud sandbox) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was efa079a6 when the first batch of the day started; the report names the commit it checked out). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_015q4675bQkU9A468RaXDJLt) through the platform API at 2026-12-18T15:52Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$2.98 of a US$8.00 limit, 1207 active seconds, 1 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 5). The report below the rule: 52609 bytes, sha256 fc6b19efb736f76030044f7de015ee97bb5361d378a025dc4469f243b6d1d86e. It is a reading and a lead, not a gate and not a ruling.

---

I checked out commit `fa36dc4591a1fa8702b176bad8ab2c9d4e14c490` (head of `main`, 18 Dec 2026). Everything below was run in my sandbox unless I mark it as read.

# How the engine treats unusual attribute column types: filter, colour by, table values

## Summary

The build finished and every family, (a) to (h), ran. No case panicked, hung or failed without a proper refusal. Most types behave well: they are either delivered exactly or refused by name. Three things change data with nothing said:

1. **Wide decimals come back with wrong values, and filters on them return the wrong rows.** A `decimal256` column (precision above 38) opens as an ordinary, displayable `Float64` column. The magnitudes are wrong: a written value of 1.2346·10⁴⁴ is delivered as 2.0713·10⁵¹ (exactly 2²⁴ times too large), and −500 is delivered as −3.5957·10¹⁹. Filters run against those wrong values: equality found 0 of 1 expected rows, and the ranges found 0 of 35 and 2 of 18. DuckDB reading the file directly gives the same wrong numbers, so the fault starts in DuckDB's Parquet reader. But the engine admits the column, and nothing in `describe`, the stream or any refusal says the file held a decimal. There is no item for this in KNOWN-LIMITATIONS.md.
2. **A "greater than" filter on a float column also returns its NaN rows.** `"f" > 0` and `"f" > 1e200` delivered every NaN row on top of pyarrow's set: 40 extra rows for float64, 41 for float32 and float16. Equality, `< 0`, `= 0` (which matches −0.0 and 0.0 alike) and `IS NULL` agreed with pyarrow. `isnan()` is refused, because function calls are not allowed in filters, so a user has no direct way to leave NaN out. No item covers this.
3. **A duration column loses its unit.** pyarrow writes `duration[s]` as a plain Parquet INT64 with no logical type. The engine sees `Int64`, admits it, and filters and displays it as a bare integer. The numbers are exact; that they are seconds is not said anywhere. No item covers this.

Two smaller observations, neither a value change: `float16` is shown as `Float32` (values exact), and a pyarrow `null`-typed column is shown as `Int32` (all NULL).

All other types behave as the code intends:
- **Exact on every path:** all integer types (including uint64 above the int64 maximum and int64 beyond 2⁵³), float64, float32, −0.0, ±Infinity, and all the text cases (empty string, a ~1 MB value, an embedded NUL, characters outside the basic plane, two Unicode normalisations, dictionary-encoded strings). The other Parquet encodings and data page v2 are also exact.
- **Refused, column by column:** `decimal128`, date, timestamp, time, binary, fixed_size_binary, list, struct and map. The file still opens. The column shows `projectable=false` with a reason, and a filter on it is refused naming the column. One file-level refusal never happened.

## What I left out because it is already settled

From KNOWN-LIMITATIONS.md I read the headings of all 90 items, the full prose of items 3, 4, 22 and 45–66, and a keyword search of the whole file (decimal, timestamp, NaN, uint64, 2^53, float16, dictionary, struct, binary, Infinity, and others). I did **not** read every HTML-comment block in its 342 KB.

- LargeUtf8 / Utf8View text columns: settled by `engine/tests/large_utf8_and_utf8_view_admission.rs` and `engine/src/attributes.rs:79-81` (read).
- Overflow in filter arithmetic: settled by `engine/tests/admitted_integer_overflow.rs` (read).
- How literals are converted against i8…u64, f32 and f64 (16777217, u64::MAX, 20-digit literals): settled by `engine/tests/filter_type_admission.rs` B-T1/B-T2 (read).
- `"bool" = TRUE` refused as CAST: settled by row C27 in `engine/tests/filter_type_admission.rs:295-297`. I re-ran it as part of the control and it matched (`Filter(ConstructNotAdmitted { construct: "CAST" })`).
- Hostile or case-colliding column names: settled by `b1_projection_hostile_names.rs` and item 53. I used plain names.
- Float32 not widened, with its bits (NaN, −0.0) kept on the display path: settled by `engine/tests/live_projection.rs:110-130` (X13). I re-ran it within family (c) and it matched.
- Date32 and Binary refused for display: settled by a unit test, `engine/src/attributes.rs:~640-660` (read).
- Colour by reading at most 1,000 features and making 12 categories, the rest drawn as Other: item 65. At most 32 columns: item 58.
- Identity column types: item 3. Folders named `name=value`: item 85. Neither is an attribute matter.

## Method

- **Engine paths.** I followed the drain pattern of `engine/tests/filter_type_admission.rs:84-115`: `AdmittedPredicate::admit`, then `ViewportQuery::all().with_filter(..)`, drained to its end. For values I streamed one column at a time with `stream_projected_with_cancel`, the pattern of `engine/tests/live_projection.rs:58-80`. "Projectable" is the fact `describe` carries: `kernel/src/skp.rs:2185-2196` calls `admit_projection_column`.
- **Colour by (read).** The shell's Table and Colour by both use one kernel request: `viewportQuery(dataset, null, null, TABLE_MAX_ROWS=1000, filter, projection)` (`frontends/shell/src/table/tableSource.ts:135`, `tableConstants.ts:13`). Categories are built in the shell from that request's text cells: NULLs skipped, code-point order, first 12 (`frontends/shell/src/style/categoryCases.ts:96-106`, `styleConstants.ts:10`). **Only Utf8, LargeUtf8 and Utf8View columns can be colour keys** (`renderer/style-ts/src/style.ts:40-47`). So NaN, Infinity and the integer cases never reach Colour by. For each Utf8 column I rebuilt the categories from what the engine delivered and compared them with pyarrow's distinct values.
- **Oracle.** Expected ids were computed in plain Python from the values pyarrow read back, using SQL NULL rules and IEEE comparisons. Values were compared bit for bit (floats by their bits; strings over 256 characters by length and SHA-256).
- **Files.** All written by pyarrow 26.0.1 (`pq.write_table`, snappy): 1,000 rows each, id = 7k+3, WKB squares in LV95, CRS taken from `engine/tests/data/epsg2056.projjson` (the `LV95_PROJJSON` in `engine/src/fixture.rs:45`), a `bbox` covering, and NULLs in every column. What the writer itself changed:
  - `date64` was stored as date32.
  - `timestamp[s]` was stored as ms, and `time32[s]` was stored as ms.
  - `duration` was stored as INT64 with no logical type.
  - `float16` was stored with the FLOAT16 logical type.
  - `fixed_size_binary` was read back by the engine as `Binary`.

## Results table

Filter columns show delivered/expected rows; "=" means the id sets were identical, "≠" means they differed. Refusals show the engine variant; I read the wire codes off the kernel mapping (`kernel/src/skp.rs:2460-2475`): `ConstructNotAdmitted` maps to `skp.filter_construct_not_admitted`, and `ColumnNotFilterable` to `skp.filter_column_not_filterable`. A display refusal is `TypeNotAdmitted`, which goes on the wire as `projection_type_not_admitted` (`kernel/src/skp.rs:1973-1979`). Every file **opened**; no file was refused because of one column.

| file | column: written type → engine type | admitted? (`describe` projectable) | filter: eq / range / is-null | colour by | values | said? |
|---|---|---|---|---|---|---|
| a_control | c_i64 int64 → Int64 | yes | = 1/1, = 188/188, = 58/58 | not a key type | exact | – |
| a_control | c_f64 double → Float64 | yes | = 1/1, = 76/76, = 52/52 | not a key type | exact | – |
| a_control | c_utf8 string → Utf8 | yes | = 64/64, = 193/193, = 43/43 | 15 categories, same as pyarrow; 3 drawn as Other (item 65) | exact | item 65 |
| a_control | c_bool → Boolean | yes | `=TRUE` refused (CAST, C27); bare = 323/323; `NOT` = 643/643; null = 34/34 | not a key type | exact | refused by name |
| b_integers | i8, i16, i32, u8, u16, u32 → same types | yes | all = (e.g. i32: 1/1, 915/915, 76/76) | not a key type | exact, including min and max | – |
| b_integers | u64 (values > 2⁶³, plus 2⁶⁴−1) → UInt64 | yes | = 1/1, = 138/138, = 76/76; `= 18446744073709551615` = 1/1 | not a key type | exact | – |
| b_integers | i64_big (2⁵³+k, plus i64 min/max) → Int64 | yes | = 1/1, = 9/9, = 76/76 | not a key type | exact | – |
| c_floats | f64s (NaN, ±Inf, −0.0, 1e300) → Float64 | yes | `=1.5` = 41/41; `=0` = 82/82; **`>0` ≠ 483/443**; `<0` = 403/403; **`>1e200` ≠ 122/82**; null = 32/32; `isnan()` refused (function) | not a key type | exact (bits) | **NaN rows in `>` not said** |
| c_floats | f32s → Float32 | yes | as above; **`>0` ≠ 484/443, `>1e200` ≠ 122/81** | not a key type | exact (bits) | **not said** |
| c_floats | f16s halffloat → **Float32** | yes | as above; **`>0` ≠ 484/443, `>1e200` ≠ 122/81** | not a key type | exact (values fit f32) | type shown as Float32, not said |
| c_floats | f64_allnull → Float64 | yes | null = 1000/1000; `>0` = 0/0 | not a key type | exact (all NULL) | – |
| c_floats | null_type (pa.null) → **Int32** | yes | null = 1000/1000; `>0` = 0/0 | not a key type | exact (all NULL) | shown as Int32 |
| d_decimals | dec_9_2, dec_38_10 → Decimal128 | no (projectable=false, with reason) | all refused, `ColumnNotFilterable` | not offered | display refused (`AttributeUnpublishable` / `TypeNotAdmitted`) | yes, by name |
| d_decimals | **dec256_50_5 → Float64** | **yes** | **eq ≠ 0/1; range ≠ 0/35**; null = 91/91 | not a key type | **changed in 909/909 non-null rows: all read 2.07126121592655e51, written ≈1.2346e44 (×2²⁴)** | **not said** |
| d_decimals | **dec256_40_0 → Float64** | **yes** | **eq ≠ 0/1; range ≠ 2/18**; null = 91/91 | not a key type | **changed in 909/909: −500 read as −3.5957e19, −499 as −3.5885e19** | **not said** |
| e_temporal | date32, date64 → Date32 | no | typed literal refused (CAST); `IS NULL` refused (Filter) | not offered | display refused | yes |
| e_temporal | ts_s/ms/us (with and without tz) → Timestamp(µs) or Timestamp(µs,"UTC"); ts_ns → Timestamp(ns); ts_ns_zurich → Timestamp(µs,"UTC") | no | refused as above | not offered | display refused | yes (refused); `describe` shows the engine's unit and zone, not the file's |
| e_temporal | time32_s/ms, time64_us/ns → Time64(µs) | no | refused as above | not offered | display refused | yes |
| e_temporal | **duration[s] → Int64** | **yes** | integer literal: = 1/1, = 173/173, = 91/91; `INTERVAL` literal refused (CAST) | not a key type | numbers exact; **unit lost** | **not said** |
| f_text | s_empty ('' beside NULL) → Utf8 | yes | `=''` = 500/500, = 200/200, = 100/100 | 5 categories, same as pyarrow ('' is one category; NULL skipped) | exact | – |
| f_text | s_big (one ~1 MB value) → Utf8 | yes | = 249/249, `>'w'` = 1/1, = 1/1; `length()` refused | 5 categories, same | exact (1,048,579 bytes, SHA matches) | – |
| f_text | s_nul (embedded U+0000) → Utf8 | yes | = 250/250, = 200/200, = 100/100 | 3 categories, same | exact | – |
| f_text | s_astral (characters outside the basic plane) → Utf8 | yes | = 250/250, = 250/250, = 100/100 | 4 categories, same | exact | – |
| f_text | s_norm (NFC and NFD é) → Utf8 | yes | NFC = 400/400, NFD = 500/500, = 100/100 (no normalisation) | 2 categories, same | exact | – |
| f_text | s_dict (dictionary) → **Utf8** | yes | = 167/167, = 435/435, = 100/100 | 6 categories, same | exact | DuckDB hands over plain Utf8, so the dictionary exclusion (`predicate.rs:1266`) is never reached |
| f_text | bin → Binary; fsb → Binary | no | `IS NULL` refused, `ColumnNotFilterable` | not offered | display refused | yes |
| g_nested | l_int → List; st → Struct; mp → Map | no | `IS NULL` refused, `ColumnNotFilterable` | not offered | display refused | yes |
| h_encodings page v1 and v2 | DELTA_BINARY_PACKED int64, BYTE_STREAM_SPLIT double, DELTA_BYTE_ARRAY string | yes | all = (1/1, 188/188, 58/58; 1/1, 76/76, 52/52; 64/64, 193/193, 43/43) | 15 categories, same; 3 Other | exact | – |

The full Table / Colour by request (every projectable column, limit 1,000) delivered 1,000 rows on every file. On g_nested it carried no attribute columns at all.

Message texts, each rendered whole by the engine:
- **Filter on a refused column:** "refused: \`dec_9_2\` cannot be filtered on — refused: \`dec_9_2\` cannot be published as an attribute — type is Decimal128(9, 2), which is not in the admissible set for a published attribute (utf8, boolean, the 8/16/32/64-bit integers, float64). Nothing is cast, widened or stringified to make a column fit; a conversion the caller did not ask for is the silent conversion docs/01 principle 8 forbids"
- **Typed literal or `= TRUE`:** "refused: CAST is not on the admitted construct list — the no-subquery, no-function-call rules are a docs/09 security boundary, not taste"
- **Function call:** "refused: a function call (\`isnan\`) is not on the admitted construct list — …" (same tail as above)
- **`describe` reason:** "refused: “dec_9_2” has type Decimal128(9, 2), which is not supported for live attribute display. Supported types: UTF-8 text, Boolean, 8/16/32/64-bit integers, Float32, Float64, or a dictionary over one of those types."

The refused-column filter text above was shown for the first refusal in each family. The other refusals I recorded by variant only.

## Where each problem is decided

**1. decimal256 is admitted with wrong values.** I ran DuckDB directly on the engine's own connection: `typeof` is DOUBLE and the value is `2.07126121592655e+51`, the same numbers the engine delivers. So the values go wrong in DuckDB 1.5.5's Parquet reader. Python confirms 1.2345678901234567e44 × 2²⁴ = 2.07126121592655e51. `dec_38_10` read correctly as DECIMAL(38,10). The engine lines that let the column through (read):
- `engine/src/dataset.rs:1166-1176`: the column types come from DuckDB's `SELECT * … LIMIT 0` export, not from the Parquet types.
- `engine/src/attributes.rs:95`: `D::Float64` is in the admitted set.
- `engine/src/predicate.rs:1276` and `:1320`: filters accept it as DOUBLE.
- `kernel/src/skp.rs:2185-2196`: `describe` reports `arrow_type: Float64` and projectable.

No KNOWN-LIMITATIONS item (no hit for "decimal").

**2. NaN rows pass "greater than" filters.** The extra ids are exactly the NaN rows: ids 3, 171, 339, … are k = 0, 24, 48, …, the rows where NaN was written. The engine places the filter text as written into DuckDB's `WHERE` (`engine/src/stream.rs:1455-1466`, read). In this run DuckDB counts NaN as greater than every number, where IEEE and pyarrow do not. `isnan` cannot be used, because function calls are refused (`engine/src/predicate.rs`, `ConstructNotAdmitted`). Whether pyarrow is the right yardstick is yours to decide. No KNOWN-LIMITATIONS item (no hit for "NaN").

**3. Duration loses its unit.** The physical type pyarrow wrote is INT64 with no logical type (from the Parquet footer, which my generator records). DuckDB exports it as BIGINT, and `engine/src/attributes.rs:91` (`D::Int64`) admits it. No KNOWN-LIMITATIONS item.

**4. Type names change without a word (no value lost).** float16 is shown as Float32, `null` as Int32, `fixed_size_binary` as Binary, and timestamps in ms or ns as µs with the zone shown as "UTC" (read through the same `dataset.rs:1166-1176`). No item.

## Gaps

- I recorded refusals by engine variant; the wire codes come from reading the kernel mapping, not from running it.
- I did not drive the shell. Colour by was reproduced from the engine's own output using the shell's logic, which I read.
- KNOWN-LIMITATIONS.md was read as described above, not every comment block.
- Only one decimal256 file shape was tried (two precisions, one writer).

## Exact commands

```
git clone https://github.com/<owner>/spatial-ide && cd spatial-ide   # HEAD fa36dc4591a1fa8702b176bad8ab2c9d4e14c490
pip install pyarrow                                   # 26.0.1
cargo test -p spatial-engine --tests --no-run         # cold build, finished
# engine/tests/attribute_type_probe.rs added (the only change: git status shows it alone, untracked)
python3 /work/gen_attr_probe.py /work/probe /spatial-ide
ATTR_PROBE_DIR=/work/probe timeout 280 cargo test -p spatial-engine --test attribute_type_probe -- --nocapture --test-threads=1
python3 /work/compare_attr_probe.py /work/probe > /work/report.txt
```

Nothing was pushed. Copies of the three files and the raw comparison output (`probe_report.txt`) are in `/mnt/session/outputs/`.

=== FILE: engine/tests/attribute_type_probe.rs ===
// SPDX-License-Identifier: AGPL-3.0-or-later
//! Attribute-type probe (measurement harness, not a pinned expectation).
//!
//! Reads the manifest written by gen_attr_probe.py (env ATTR_PROBE_DIR), and for each pyarrow-written
//! file records what the engine does through the three user paths:
//!   - open (Dataset::open), and the per-column projectable fact describe_dataset carries
//!     (kernel/src/skp.rs calls spatial_engine::attributes::admit_projection_column);
//!   - filter: AdmittedPredicate::admit, then a drain of ViewportQuery::all().with_filter(..) to its
//!     terminal, collecting ids -- the drain_ids pattern of engine/tests/filter_type_admission.rs;
//!   - values: a one-column projection streamed whole (stream_projected_with_cancel, the
//!     engine/tests/live_projection.rs pattern), each delivered cell in a canonical form;
//!   - the Table / Colour by request: every projectable column, no filter, limit 1000
//!     (frontends/shell/src/table/tableSource.ts viewportQuery(..., TABLE_MAX_ROWS, filter, projection)).
//! Writes ATTR_PROBE_DIR/results.json. It asserts nothing about the outcomes: a panic inside one
//! case is caught and recorded, so every case is reported.

use std::collections::BTreeMap;
use std::panic::{catch_unwind, AssertUnwindSafe};

use arrow::array::*;
use arrow::datatypes::DataType;
use serde_json::{json, Value};
use sha2::{Digest, Sha256};

use spatial_engine::cancel::CancelToken;
use spatial_engine::{AdmittedPredicate, BatchStream, Dataset, ViewportQuery, ID_COLUMN};

fn variant<T: std::fmt::Debug>(e: &T) -> String {
    let d = format!("{e:?}");
    d.split(|c: char| c == ' ' || c == '{' || c == '(').next().unwrap_or("").to_string()
}

fn err_json<T: std::fmt::Debug + std::fmt::Display>(e: &T) -> Value {
    json!({"variant": variant(e), "display": e.to_string(), "debug": format!("{e:?}")})
}

fn canon_str(s: &str) -> String {
    if s.chars().count() <= 256 {
        format!("s:{s}")
    } else {
        let mut h = Sha256::new();
        h.update(s.as_bytes());
        let hex: String = h.finalize().iter().map(|b| format!("{b:02x}")).collect();
        format!("s:len={}:sha256={hex}", s.len())
    }
}

fn canon(col: &dyn Array, r: usize) -> Value {
    if col.is_null(r) {
        return Value::Null;
    }
    macro_rules! int {
        ($t:ty) => {
            json!(format!("i:{}", col.as_any().downcast_ref::<$t>().unwrap().value(r)))
        };
    }
    match col.data_type() {
        DataType::Int8 => int!(Int8Array),
        DataType::Int16 => int!(Int16Array),
        DataType::Int32 => int!(Int32Array),
        DataType::Int64 => int!(Int64Array),
        DataType::UInt8 => int!(UInt8Array),
        DataType::UInt16 => int!(UInt16Array),
        DataType::UInt32 => int!(UInt32Array),
        DataType::UInt64 => int!(UInt64Array),
        DataType::Float32 => json!(format!(
            "f32:{:08x}",
            col.as_any().downcast_ref::<Float32Array>().unwrap().value(r).to_bits()
        )),
        DataType::Float64 => json!(format!(
            "f64:{:016x}",
            col.as_any().downcast_ref::<Float64Array>().unwrap().value(r).to_bits()
        )),
        DataType::Boolean => json!(format!(
            "b:{}",
            col.as_any().downcast_ref::<BooleanArray>().unwrap().value(r)
        )),
        DataType::Utf8 => json!(canon_str(col.as_any().downcast_ref::<StringArray>().unwrap().value(r))),
        DataType::LargeUtf8 => json!(canon_str(col.as_any().downcast_ref::<LargeStringArray>().unwrap().value(r))),
        other => {
            let f = arrow::util::display::ArrayFormatter::try_new(col, &Default::default()).unwrap();
            json!(format!("x:{other}:{}", f.value(r)))
        }
    }
}

/// Drain to the terminal. Returns (rows by id for the named columns, emitted schema) or the error.
fn drain(
    mut stream: BatchStream,
    cols: &[String],
) -> Result<(BTreeMap<u64, Vec<Value>>, Vec<String>, usize), Value> {
    let mut rows = BTreeMap::new();
    let mut schema = Vec::new();
    let mut n = 0usize;
    let mut buf = Vec::new();
    while let Some(info) = stream.next_into(&mut buf) {
        if let Err(e) = info {
            return Err(json!({"terminal": err_json(&e), "rows_before": n}));
        }
        let reader =
            arrow::ipc::reader::StreamReader::try_new(std::io::Cursor::new(&buf), None).unwrap();
        if schema.is_empty() {
            schema = reader
                .schema()
                .fields()
                .iter()
                .map(|f| format!("{}:{}", f.name(), f.data_type()))
                .collect();
        }
        for batch in reader {
            let batch = batch.unwrap();
            let ids = batch
                .column_by_name(ID_COLUMN)
                .unwrap()
                .as_any()
                .downcast_ref::<UInt64Array>()
                .unwrap()
                .clone();
            for r in 0..batch.num_rows() {
                let vals = cols
                    .iter()
                    .map(|c| canon(batch.column_by_name(c).unwrap().as_ref(), r))
                    .collect();
                rows.insert(ids.value(r), vals);
                n += 1;
            }
        }
        buf.clear();
    }
    Ok((rows, schema, n))
}

fn caught<F: FnOnce() -> Value>(f: F) -> Value {
    match catch_unwind(AssertUnwindSafe(f)) {
        Ok(v) => v,
        Err(p) => {
            let msg = p
                .downcast_ref::<String>()
                .cloned()
                .or_else(|| p.downcast_ref::<&str>().map(|s| s.to_string()))
                .unwrap_or_default();
            json!({"panic": msg})
        }
    }
}

fn probe_file(dir: &std::path::Path, entry: &Value) -> Value {
    let path = dir.join(entry["file"].as_str().unwrap());
    let ds = match Dataset::open(&path) {
        Ok(ds) => ds,
        Err(e) => return json!({"open": {"refused": err_json(&e)}}),
    };
    let geom = ds.geometry_column().to_string();
    let idcol = ds.identity().source().source_column().to_string();
    let schema: Vec<Value> = ds
        .file_schema()
        .fields()
        .iter()
        .map(|f| {
            let p = spatial_engine::attributes::admit_projection_column(f, &geom, &idcol);
            json!({"name": f.name(), "arrow_type": f.data_type().to_string(), "nullable": f.is_nullable(),
                   "projectable": p.is_ok(), "projectable_refusal": p.err().map(|e| err_json(&e))})
        })
        .collect();

    let mut filters = Vec::new();
    for f in entry["filters"].as_array().unwrap() {
        let sql = f["sql"].as_str().unwrap().to_string();
        let res = caught(|| match AdmittedPredicate::admit(sql.clone(), &ds) {
            Err(e) => json!({"admit": "refused", "error": err_json(&e)}),
            Ok(p) => {
                let q = ViewportQuery::all().with_filter(p);
                match ds.stream_with_cancel(&q, CancelToken::new()) {
                    Err(e) => json!({"admit": "admitted", "stream_refused": err_json(&e)}),
                    Ok(s) => match drain(s, &[]) {
                        Ok((rows, _, _)) => json!({"admit": "admitted",
                            "delivered": rows.keys().copied().collect::<Vec<u64>>()}),
                        Err(t) => json!({"admit": "admitted", "terminal": t}),
                    },
                }
            }
        });
        filters.push(json!({"sql": sql, "col": f["col"], "kind": f["kind"], "result": res}));
    }

    let mut values = serde_json::Map::new();
    for c in entry["columns"].as_array().unwrap() {
        let c = c.as_str().unwrap().to_string();
        let res = caught(|| match ds.resolve_projection(&[c.clone()]) {
            Err(e) => json!({"projection": "refused", "error": err_json(&e)}),
            Ok(p) => match ds.stream_projected_with_cancel(&ViewportQuery::all(), &p, CancelToken::new()) {
                Err(e) => json!({"projection": "admitted", "stream_refused": err_json(&e)}),
                Ok(s) => match drain(s, &[c.clone()]) {
                    Ok((rows, schema, n)) => json!({"projection": "admitted", "emitted_schema": schema,
                        "rows": n,
                        "values": rows.into_iter().map(|(k, v)| (k.to_string(), v[0].clone())).collect::<serde_json::Map<_,_>>()}),
                    Err(t) => json!({"projection": "admitted", "terminal": t}),
                },
            },
        });
        values.insert(c, res);
    }

    // The Table / Colour by request: every projectable column (first 32), no filter, limit 1000.
    let proj_names: Vec<String> = schema
        .iter()
        .filter(|f| f["projectable"].as_bool().unwrap())
        .map(|f| f["name"].as_str().unwrap().to_string())
        .take(32)
        .collect();
    let table = caught(|| match ds.resolve_projection(&proj_names) {
        Err(e) => json!({"projection": "refused", "error": err_json(&e)}),
        Ok(p) => match ds.stream_projected_with_cancel(&ViewportQuery::all().with_limit(1000), &p, CancelToken::new()) {
            Err(e) => json!({"stream_refused": err_json(&e)}),
            Ok(s) => match drain(s, &proj_names) {
                Ok((_, schema, n)) => json!({"rows": n, "emitted_schema": schema}),
                Err(t) => json!({"terminal": t}),
            },
        },
    });

    json!({"open": "admitted", "schema": schema, "filters": filters, "values": values,
           "table_request": {"columns": proj_names, "result": table}})
}

#[test]
fn attribute_type_probe() {
    let Ok(dir) = std::env::var("ATTR_PROBE_DIR") else {
        eprintln!("ATTR_PROBE_DIR not set; nothing probed");
        return;
    };
    let dir = std::path::PathBuf::from(dir);
    let manifest: Value =
        serde_json::from_slice(&std::fs::read(dir.join("manifest.json")).unwrap()).unwrap();
    let only = std::env::var("ATTR_PROBE_ONLY").ok();
    let mut out = serde_json::Map::new();
    for entry in manifest["files"].as_array().unwrap() {
        let name = entry["file"].as_str().unwrap().to_string();
        if let Some(o) = &only {
            if !name.contains(o.as_str()) {
                continue;
            }
        }
        eprintln!("probing {name}");
        let res = caught(|| probe_file(&dir, entry));
        out.insert(name, res);
    }
    let out_name = std::env::var("ATTR_PROBE_OUT").unwrap_or_else(|_| "results.json".into());
    std::fs::write(dir.join(out_name), serde_json::to_vec_pretty(&Value::Object(out)).unwrap()).unwrap();
}


/// Direct DuckDB read of the decimal256 columns, outside the engine, on the engine's own configured
/// connection (spatial_engine::fixture::configured_connection): what type and value DuckDB itself
/// gives, so a changed value can be placed in DuckDB's reader or in the engine.
#[test]
fn attribute_type_probe_duckdb_direct_decimal256() {
    let Ok(dir) = std::env::var("ATTR_PROBE_DIR") else { return };
    let path = std::path::PathBuf::from(dir).join("d_decimals.parquet");
    let conn = spatial_engine::fixture::configured_connection().expect("connection");
    let sql = format!(
        "SELECT id, typeof(dec256_50_5), CAST(dec256_50_5 AS VARCHAR), typeof(dec256_40_0), CAST(dec256_40_0 AS VARCHAR), \
         typeof(dec_38_10), CAST(dec_38_10 AS VARCHAR) FROM read_parquet('{}') ORDER BY id LIMIT 4",
        path.to_string_lossy()
    );
    let mut stmt = conn.prepare(&sql).unwrap();
    let rows = stmt
        .query_map([], |r| {
            Ok((0..7).map(|i| r.get::<_, Option<String>>(i).unwrap_or_else(|_| r.get::<_, i64>(i).ok().map(|v| v.to_string()))).collect::<Vec<_>>())
        })
        .unwrap();
    for row in rows {
        eprintln!("DUCKDB-DIRECT {:?}", row.unwrap());
    }
}
=== END ===

=== FILE: tools/attr-probe/gen_attr_probe.py ===
#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-or-later
"""Attribute-type probe generator: one GeoParquet file per family, written by pyarrow.

Every file: 1,000 rows, a unique int64 "id", WKB polygons (one square per row, LV95 metres),
the CRS the in-tree fixtures declare (engine/tests/data/epsg2056.projjson, via engine/src/fixture.rs
LV95_PROJJSON), geometry_types ["Polygon"], a covering bbox struct column, geo version 1.1.0.
Writes <out>/<family>.parquet and <out>/manifest.json, which holds, per file, the filters to run
with the ids pyarrow/Python expect, and the canonical value of every written cell.

Usage: python3 gen_attr_probe.py <out-dir> <repo-root>
"""
import datetime as dt
import decimal
import hashlib
import json
import math
import os
import struct
import sys
import unicodedata

import pyarrow as pa
import pyarrow.parquet as pq

N = 1000
OUT = sys.argv[1]
REPO = sys.argv[2]
os.makedirs(OUT, exist_ok=True)
CRS = json.load(open(os.path.join(REPO, "engine/tests/data/epsg2056.projjson")))
IDS = [i * 7 + 3 for i in range(N)]  # unique int64, not the row ordinal


def poly(i):
    x0 = 2600000.0 + (i % 40) * 100.0
    y0 = 1200000.0 + (i // 40) * 100.0
    ring = [(x0, y0), (x0 + 50, y0), (x0 + 50, y0 + 50), (x0, y0 + 50), (x0, y0)]
    b = struct.pack("<BII", 1, 3, 1) + struct.pack("<I", len(ring))
    for x, y in ring:
        b += struct.pack("<dd", x, y)
    return b, (x0, y0, x0 + 50, y0 + 50)


GEOMS = [poly(i) for i in range(N)]


def base_columns():
    bbox = pa.array(
        [{"xmin": g[1][0], "ymin": g[1][1], "xmax": g[1][2], "ymax": g[1][3]} for g in GEOMS],
        pa.struct([("xmin", pa.float64()), ("ymin", pa.float64()), ("xmax", pa.float64()), ("ymax", pa.float64())]),
    )
    return {"id": pa.array(IDS, pa.int64()), "geometry": pa.array([g[0] for g in GEOMS], pa.binary()), "bbox": bbox}


def geo_meta():
    xs = [g[1] for g in GEOMS]
    return {
        "version": "1.1.0",
        "primary_column": "geometry",
        "columns": {"geometry": {
            "encoding": "WKB", "geometry_types": ["Polygon"], "crs": CRS,
            "covering": {"bbox": {"xmin": ["bbox", "xmin"], "ymin": ["bbox", "ymin"],
                                  "xmax": ["bbox", "xmax"], "ymax": ["bbox", "ymax"]}},
            "bbox": [min(b[0] for b in xs), min(b[1] for b in xs), max(b[2] for b in xs), max(b[3] for b in xs)],
        }},
    }


# ---- canonical forms (the Rust probe writes the same forms for what the engine delivers) ----
def canon_str(s):
    if len(s) <= 256:
        return "s:" + s
    return "s:len=%d:sha256=%s" % (len(s.encode("utf-8")), hashlib.sha256(s.encode("utf-8")).hexdigest())


def canon(v, t):
    if v is None:
        return None
    if pa.types.is_boolean(t):
        return "b:" + ("true" if v else "false")
    if pa.types.is_integer(t):
        return "i:%d" % v
    if pa.types.is_float32(t) or pa.types.is_float16(t):
        return "f32:%08x" % struct.unpack(">I", struct.pack(">f", float(v)))[0]
    if pa.types.is_float64(t):
        return "f64:%016x" % struct.unpack(">Q", struct.pack(">d", v))[0]
    if pa.types.is_string(t) or pa.types.is_large_string(t):
        return canon_str(v)
    if pa.types.is_decimal(t):  # exact value kept; the correctly rounded double is noted beside it
        return "x:%s (f64:%016x)" % (v, struct.unpack(">Q", struct.pack(">d", float(v)))[0])
    if pa.types.is_duration(t):  # compared as its integer count of the column's unit
        return "i:%d" % (v // dt.timedelta(**{{"s": "seconds", "ms": "milliseconds", "us": "microseconds"}[t.unit]: 1}))
    if pa.types.is_dictionary(t):
        return canon(v, t.value_type)
    return "x:" + repr(v)


# ---- filter oracles: SQL three-valued logic, IEEE comparisons, plain Python ----
def ids_where(vals, pred):
    out = []
    for i, v in zip(IDS, vals):
        if pred(v):
            out.append(i)
    return out


def std_filters(col, vals, eq, lo, hi, sql_lit=repr):
    """equality on a present value, a half-open range, IS NULL."""
    q = '"%s"' % col
    return [
        {"col": col, "kind": "eq", "sql": "%s = %s" % (q, sql_lit(eq)),
         "expected": ids_where(vals, lambda v: v is not None and v == eq)},
        {"col": col, "kind": "range", "sql": "%s >= %s AND %s < %s" % (q, sql_lit(lo), q, sql_lit(hi)),
         "expected": ids_where(vals, lambda v: v is not None and lo <= v < hi)},
        {"col": col, "kind": "isnull", "sql": "%s IS NULL" % q,
         "expected": ids_where(vals, lambda v: v is None)},
    ]


def nullify(vals, every=17, offset=0):
    return [None if (k + offset) % every == 0 else v for k, v in enumerate(vals)]


MANIFEST = {"files": []}


def write(name, cols, filters, writer_kwargs=None, note=""):
    base = base_columns()
    arrays = {"id": base["id"]}
    arrays.update(cols)
    arrays["geometry"] = base["geometry"]
    arrays["bbox"] = base["bbox"]
    table = pa.table(arrays)
    meta = dict(table.schema.metadata or {})
    meta[b"geo"] = json.dumps(geo_meta()).encode()
    table = table.replace_schema_metadata(meta)
    path = os.path.join(OUT, name + ".parquet")
    kw = {"compression": "snappy"}
    kw.update(writer_kwargs or {})
    pq.write_table(table, path, **kw)
    # what the writer actually stored, read back by pyarrow (the written values)
    back = pq.read_table(path)
    values, types = {}, {}
    for c in cols:
        t = back.schema.field(c).type
        types[c] = {"written_arrow": str(cols[c].type), "read_back_arrow": str(t),
                    "parquet_physical": None}
        values[c] = {str(i): canon(v, t) for i, v in zip(IDS, back.column(c).to_pylist())}
    md = pq.ParquetFile(path).metadata
    rg = md.row_group(0)
    for j in range(rg.num_columns):
        cm = rg.column(j)
        top = cm.path_in_schema.split(".")[0]
        if top in types:
            types[top]["parquet_physical"] = (types[top]["parquet_physical"] or "") + \
                "%s:%s/%s/%s " % (cm.path_in_schema, cm.physical_type, md.schema.column(j).logical_type, ",".join(cm.encodings))
    MANIFEST["files"].append({"file": name + ".parquet", "writer": "pyarrow " + pa.__version__ + " pq.write_table " + json.dumps({k: str(v) for k, v in kw.items()}),
                              "note": note, "columns": list(cols), "types": types, "filters": filters, "values": values})


R = range(N)

# (a) control
i64 = nullify([(k * 37) % 1000 - 500 for k in R], 17, 1)
f64 = nullify([((k * 37) % 1000) / 8.0 - 60.0 for k in R], 19, 2)
utf = nullify(["cat_%02d" % (k % 15) for k in R], 23, 3)
boo = nullify([k % 3 == 0 for k in R], 29, 4)
write("a_control", {
    "c_i64": pa.array(i64, pa.int64()), "c_f64": pa.array(f64, pa.float64()),
    "c_utf8": pa.array(utf, pa.string()), "c_bool": pa.array(boo, pa.bool_())},
    std_filters("c_i64", i64, i64[5], -100, 100) + std_filters("c_f64", f64, f64[5], 0, 10)
    + std_filters("c_utf8", utf, "cat_07", "cat_03", "cat_06", sql_lit=lambda s: "'%s'" % s)
    + [{"col": "c_bool", "kind": "eq", "sql": '"c_bool" = TRUE', "expected": ids_where(boo, lambda v: v is True)},
       {"col": "c_bool", "kind": "bare", "sql": '"c_bool"', "expected": ids_where(boo, lambda v: v is True)},
       {"col": "c_bool", "kind": "not", "sql": 'NOT "c_bool"', "expected": ids_where(boo, lambda v: v is False)},
       {"col": "c_bool", "kind": "isnull", "sql": '"c_bool" IS NULL', "expected": ids_where(boo, lambda v: v is None)}])

# (b) integers
I64MAX = 2**63 - 1
cols, flt = {}, []
for name, t, lo_, hi_ in [("i8", pa.int8(), -128, 127), ("i16", pa.int16(), -32768, 32767),
                          ("i32", pa.int32(), -2**31, 2**31 - 1), ("u8", pa.uint8(), 0, 255),
                          ("u16", pa.uint16(), 0, 65535), ("u32", pa.uint32(), 0, 2**32 - 1)]:
    span = hi_ - lo_
    v = nullify([lo_ + (k * 7919) % (span + 1) if k % 50 else (lo_ if k % 100 == 0 else hi_) for k in R], 13, 1)
    cols[name] = pa.array(v, t)
    mid = lo_ + span // 2
    flt += std_filters(name, v, v[3], lo_, mid)
u64 = nullify([(I64MAX + 1 + k * 1000003) if k % 2 else k for k in R], 13, 2)
u64[999] = 2**64 - 1
cols["u64"] = pa.array(u64, pa.uint64())
flt += std_filters("u64", u64, u64[5], I64MAX + 1, I64MAX + 1 + 300 * 1000003)
flt.append({"col": "u64", "kind": "eq_max", "sql": '"u64" = 18446744073709551615', "expected": ids_where(u64, lambda v: v == 2**64 - 1)})
big = nullify([2**53 + k for k in R], 13, 3)  # beyond 2^53: neighbours differ by 1, so no double can tell them apart
big[998] = I64MAX
big[997] = -2**63
cols["i64_big"] = pa.array(big, pa.int64())
flt += std_filters("i64_big", big, 2**53 + 1, 2**53 + 10, 2**53 + 20)
write("b_integers", cols, flt)

# (c) floats
spec_vals = [float("nan"), float("inf"), float("-inf"), -0.0, 0.0, 1.5, -2.25, 1e300]
f64s = nullify([spec_vals[k % len(spec_vals)] if k % 3 == 0 else (k - 500) / 4.0 for k in R], 31, 1)
f32s_py = nullify([spec_vals[k % len(spec_vals)] if k % 3 == 0 else (k - 500) / 4.0 for k in R], 31, 2)
f32s_py = [None if v is None else (struct.unpack("<f", struct.pack("<f", v))[0] if math.isfinite(v) and abs(v) < 3e38 else (v if not math.isfinite(v) else float("inf"))) for v in f32s_py]
import numpy as np
f16s_np = [None if v is None else (float(np.float16(v))) for v in f32s_py]
cols = {"f64s": pa.array(f64s, pa.float64()), "f32s": pa.array(f32s_py, pa.float32()),
        "f16s": pa.array([None if v is None else np.float16(v) for v in f16s_np], pa.float16()),
        "f64_allnull": pa.array([None] * N, pa.float64()), "null_type": pa.nulls(N)}
def fcmp(op, x):
    return lambda v: v is not None and op(v, x)
flt = []
for c, vals in [("f64s", f64s), ("f32s", f32s_py), ("f16s", f16s_np)]:
    q = '"%s"' % c
    flt += [
        {"col": c, "kind": "eq", "sql": "%s = 1.5" % q, "expected": ids_where(vals, fcmp(lambda a, b: a == b, 1.5))},
        {"col": c, "kind": "eq_zero", "sql": "%s = 0" % q, "expected": ids_where(vals, fcmp(lambda a, b: a == b, 0.0))},
        {"col": c, "kind": "range", "sql": "%s > 0" % q, "expected": ids_where(vals, fcmp(lambda a, b: a > b, 0.0))},
        {"col": c, "kind": "range_lt", "sql": "%s < 0" % q, "expected": ids_where(vals, fcmp(lambda a, b: a < b, 0.0))},
        {"col": c, "kind": "range_big", "sql": "%s > 1e200" % q, "expected": ids_where(vals, fcmp(lambda a, b: a > b, 1e200))},
        {"col": c, "kind": "isnull", "sql": "%s IS NULL" % q, "expected": ids_where(vals, lambda v: v is None)},
        {"col": c, "kind": "isnan", "sql": "isnan(%s)" % q, "expected": ids_where(vals, lambda v: v is not None and math.isnan(v))},
    ]
for c in ["f64_allnull", "null_type"]:
    flt += [{"col": c, "kind": "isnull", "sql": '"%s" IS NULL' % c, "expected": list(IDS)},
            {"col": c, "kind": "range", "sql": '"%s" > 0' % c, "expected": []}]
write("c_floats", cols, flt)

# (d) decimals
D = decimal.Decimal
decimal.getcontext().prec = 100  # the default 28 digits would round the 38- and 50-digit values
d92 = nullify([D(k * 1234 - 600000) / D(100) for k in R], 11, 1)
d3810 = nullify([D("12345678901234567890.1234567891") + D(k) / D(10**10) for k in R], 11, 2)
d256 = nullify([D("123456789012345678901234567890123456789012345.12345") + D(k) for k in R], 11, 3)
d256s = nullify([D(k - 500) for k in R], 11, 4)  # small values in a wide decimal256
cols = {"dec_9_2": pa.array(d92, pa.decimal128(9, 2)), "dec_38_10": pa.array(d3810, pa.decimal128(38, 10)),
        "dec256_50_5": pa.array(d256, pa.decimal256(50, 5)), "dec256_40_0": pa.array(d256s, pa.decimal256(40, 0))}
flt = std_filters("dec_9_2", d92, d92[5], D("-10.00"), D("10.00"), sql_lit=str) + \
      std_filters("dec_38_10", d3810, d3810[5], d3810[2], d3810[40], sql_lit=str) + \
      std_filters("dec256_50_5", d256, d256[5], d256[2], d256[40], sql_lit=str) + \
      std_filters("dec256_40_0", d256s, D(-3), D(-10), D(10), sql_lit=str)
write("d_decimals", cols, flt)

# (e) temporal
base = dt.datetime(2020, 3, 29, 0, 30, 0)
dts = [base + dt.timedelta(minutes=37 * k, microseconds=k) for k in R]
cols, flt = {}, []
def add(name, arr, vals, lit):
    cols[name] = arr
    pick = lambda j: next(vals[k] for k in range(j, N) if vals[k] is not None)
    flt.extend(std_filters(name, vals, pick(4), pick(10), pick(200), sql_lit=lit))
dates = nullify([dt.date(2020, 1, 1) + dt.timedelta(days=k) for k in R], 11, 1)
add("date32", pa.array(dates, pa.date32()), dates, lambda d: "DATE '%s'" % d)
add("date64", pa.array(dates, pa.date64()), dates, lambda d: "DATE '%s'" % d)
for unit in ["s", "ms", "us", "ns"]:
    vals = nullify([d.replace(microsecond=0) if unit == "s" else (d.replace(microsecond=(d.microsecond // 1000) * 1000) if unit == "ms" else d) for d in dts], 11, 2)
    add("ts_" + unit, pa.array(vals, pa.timestamp(unit)), vals, lambda d: "TIMESTAMP '%s'" % d)
    zvals = [None if v is None else v.replace(tzinfo=dt.timezone.utc) for v in vals]
    add("ts_%s_zurich" % unit, pa.array(zvals, pa.timestamp(unit, tz="Europe/Zurich")), zvals, lambda d: "TIMESTAMPTZ '%s'" % d)
times = nullify([(dt.datetime(2000, 1, 1) + dt.timedelta(seconds=37 * k, microseconds=k)).time() for k in R], 11, 3)
t_s = [None if t is None else t.replace(microsecond=0) for t in times]
t_ms = [None if t is None else t.replace(microsecond=(t.microsecond // 1000) * 1000) for t in times]
add("time32_s", pa.array(t_s, pa.time32("s")), t_s, lambda t: "TIME '%s'" % t)
add("time32_ms", pa.array(t_ms, pa.time32("ms")), t_ms, lambda t: "TIME '%s'" % t)
add("time64_us", pa.array(times, pa.time64("us")), times, lambda t: "TIME '%s'" % t)
add("time64_ns", pa.array(times, pa.time64("ns")), times, lambda t: "TIME '%s'" % t)
durs = nullify([dt.timedelta(seconds=k * 61) for k in R], 11, 4)
add("duration_s", pa.array(durs, pa.duration("s")), durs, lambda d: "%d" % d.total_seconds())  # integer literal: the engine sees BIGINT
flt.append({"col": "duration_s", "kind": "eq_interval", "sql": "\"duration_s\" = INTERVAL '61 seconds'", "expected": ids_where(durs, lambda v: v == dt.timedelta(seconds=61))})
write("e_temporal", cols, flt, note="parquet has no second-unit timestamp or duration type: what pyarrow stored is in types.parquet_physical")

# (f) text
big_s = "x" * (1 << 20) + "END"
s_empty = nullify(["" if k % 2 == 0 else "v%d" % (k % 5) for k in R], 10, 1)
s_big = ["small_%d" % (k % 4) for k in R]; s_big[500] = big_s; s_big[501] = None
s_nul = nullify(["a\x00b" if k % 4 == 0 else ("a" if k % 4 == 1 else "ab") for k in R], 10, 2)
astral = ["\U0001F600", "\U00020000", "\U0001D11E", "plain"]
s_astral = nullify([astral[k % 4] for k in R], 10, 3)
nfc, nfd = unicodedata.normalize("NFC", "caf\u00e9"), unicodedata.normalize("NFD", "caf\u00e9")
assert nfc != nfd
s_norm = nullify([nfc if k % 2 == 0 else nfd for k in R], 10, 4)
s_dict = nullify(["dict_%d" % (k % 6) for k in R], 10, 5)
bins = nullify([bytes([k % 256, 0, 255]) for k in R], 10, 6)
fsb = nullify([struct.pack(">I", k) for k in R], 10, 7)
lit = lambda s: "'%s'" % s.replace("'", "''")
cols = {"s_empty": pa.array(s_empty, pa.string()), "s_big": pa.array(s_big, pa.string()),
        "s_nul": pa.array(s_nul, pa.string()), "s_astral": pa.array(s_astral, pa.string()),
        "s_norm": pa.array(s_norm, pa.string()),
        "s_dict": pa.array(s_dict, pa.string()).dictionary_encode(),
        "bin": pa.array(bins, pa.binary()), "fsb": pa.array(fsb, pa.binary(4))}
flt = []
flt += [{"col": "s_empty", "kind": "eq_empty", "sql": "\"s_empty\" = ''", "expected": ids_where(s_empty, lambda v: v == "")},
        {"col": "s_empty", "kind": "range", "sql": "\"s_empty\" >= 'v1' AND \"s_empty\" < 'v3'", "expected": ids_where(s_empty, lambda v: v is not None and "v1" <= v < "v3")},
        {"col": "s_empty", "kind": "isnull", "sql": "\"s_empty\" IS NULL", "expected": ids_where(s_empty, lambda v: v is None)}]
flt += [{"col": "s_big", "kind": "eq", "sql": "\"s_big\" = 'small_1'", "expected": ids_where(s_big, lambda v: v == "small_1")},
        {"col": "s_big", "kind": "range", "sql": "\"s_big\" > 'w'", "expected": ids_where(s_big, lambda v: v is not None and v > "w")},
        {"col": "s_big", "kind": "len", "sql": "length(\"s_big\") > 1000000", "expected": ids_where(s_big, lambda v: v is not None and len(v) > 1000000)},
        {"col": "s_big", "kind": "isnull", "sql": "\"s_big\" IS NULL", "expected": ids_where(s_big, lambda v: v is None)}]
flt += [{"col": "s_nul", "kind": "eq_a", "sql": "\"s_nul\" = 'a'", "expected": ids_where(s_nul, lambda v: v == "a")},
        {"col": "s_nul", "kind": "range", "sql": "\"s_nul\" > 'a' AND \"s_nul\" < 'ab'", "expected": ids_where(s_nul, lambda v: v is not None and "a" < v < "ab")},
        {"col": "s_nul", "kind": "isnull", "sql": "\"s_nul\" IS NULL", "expected": ids_where(s_nul, lambda v: v is None)}]
flt += std_filters("s_astral", s_astral, "\U0001F600", "\U0001D000", "\U0001F000", sql_lit=lit)
flt += [{"col": "s_norm", "kind": "eq_nfc", "sql": "\"s_norm\" = '%s'" % nfc, "expected": ids_where(s_norm, lambda v: v == nfc)},
        {"col": "s_norm", "kind": "eq_nfd", "sql": "\"s_norm\" = '%s'" % nfd, "expected": ids_where(s_norm, lambda v: v == nfd)},
        {"col": "s_norm", "kind": "isnull", "sql": "\"s_norm\" IS NULL", "expected": ids_where(s_norm, lambda v: v is None)}]
flt += std_filters("s_dict", s_dict, "dict_2", "dict_1", "dict_4", sql_lit=lit)
flt += [{"col": "bin", "kind": "isnull", "sql": "\"bin\" IS NULL", "expected": ids_where(bins, lambda v: v is None)},
        {"col": "fsb", "kind": "isnull", "sql": "\"fsb\" IS NULL", "expected": ids_where(fsb, lambda v: v is None)}]
write("f_text", cols, flt)

# (g) nested
lst = nullify([[k, k + 1] if k % 3 else [] for k in R], 9, 1)
stc = nullify([{"a": k, "b": "s%d" % (k % 3)} for k in R], 9, 2)
mp = nullify([[("k%d" % (k % 3), k)] for k in R], 9, 3)
cols = {"l_int": pa.array(lst, pa.list_(pa.int64())),
        "st": pa.array(stc, pa.struct([("a", pa.int64()), ("b", pa.string())])),
        "mp": pa.array(mp, pa.map_(pa.string(), pa.int64()))}
flt = [{"col": c, "kind": "isnull", "sql": "\"%s\" IS NULL" % c, "expected": ids_where(v, lambda x: x is None)} for c, v in
       [("l_int", lst), ("st", stc), ("mp", mp)]]
write("g_nested", cols, flt)

# (h) other Parquet encodings, data page v1 and v2
for ver in ["1.0", "2.0"]:
    hi = nullify([(k * 37) % 1000 - 500 for k in R], 17, 1)
    hf = nullify([((k * 37) % 1000) / 8.0 - 60.0 for k in R], 19, 2)
    hs = nullify(["cat_%02d" % (k % 15) for k in R], 23, 3)
    write("h_encodings_page_v" + ver[0], {"e_i64_dbp": pa.array(hi, pa.int64()), "e_f64_bss": pa.array(hf, pa.float64()),
                                          "e_utf8_dba": pa.array(hs, pa.string())},
          std_filters("e_i64_dbp", hi, hi[5], -100, 100) + std_filters("e_f64_bss", hf, hf[5], 0, 10)
          + std_filters("e_utf8_dba", hs, "cat_07", "cat_03", "cat_06", sql_lit=lambda s: "'%s'" % s),
          writer_kwargs={"use_dictionary": False, "data_page_version": ver,
                         "column_encoding": {"e_i64_dbp": "DELTA_BINARY_PACKED", "e_f64_bss": "BYTE_STREAM_SPLIT",
                                             "e_utf8_dba": "DELTA_BYTE_ARRAY", "id": "PLAIN"}})

json.dump(MANIFEST, open(os.path.join(OUT, "manifest.json"), "w"))
for f in MANIFEST["files"]:
    print(f["file"], {c: (t["read_back_arrow"], t["parquet_physical"]) for c, t in f["types"].items()})
=== END ===

=== FILE: tools/attr-probe/compare_attr_probe.py ===
#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-or-later
"""Compare the engine's results.json (attribute_type_probe.rs) with the manifest pyarrow wrote.
Usage: python3 compare_attr_probe.py <probe-dir>   -> prints a Markdown table and per-case details."""
import json, sys, os
D = sys.argv[1]
man = json.load(open(os.path.join(D, "manifest.json")))
res = json.load(open(os.path.join(D, "results.json")))
CAT_MAX = 12  # frontends/shell/src/style/styleConstants.ts CATEGORY_MAX_CASES

def short(e):
    if e is None: return ""
    return e.get("variant", "") + ": " + e.get("display", "")

rows, details = [], []
for f in man["files"]:
    r = res.get(f["file"])
    if r is None:
        rows.append((f["file"], "-", "NOT RUN", "", "", "", "")); continue
    if "panic" in r:
        rows.append((f["file"], "-", "PANIC " + r["panic"], "", "", "", "")); continue
    if r["open"] != "admitted":
        e = r["open"]["refused"]
        for c in f["columns"]:
            rows.append((f["file"], c, "file refused: " + short(e), "", "", "", ""))
        continue
    sch = {s["name"]: s for s in r["schema"]}
    for c in f["columns"]:
        s = sch.get(c)
        t = f["types"][c]
        typ = "%s → engine %s" % (t["read_back_arrow"], s["arrow_type"] if s else "ABSENT")
        adm = "opens; projectable=%s" % (s["projectable"] if s else "n/a")
        # filters
        fparts = []
        for fl, fr in zip([x for x in f["filters"] if x["col"] == c], [x for x in r["filters"] if x["col"] == c]):
            res_ = fr["result"]
            if "panic" in res_:
                fparts.append("%s PANIC" % fl["kind"]); continue
            if res_["admit"] == "refused":
                fparts.append("%s refused(%s)" % (fl["kind"], res_["error"]["variant"])); continue
            if "delivered" not in res_:
                fparts.append("%s ERROR %s" % (fl["kind"], json.dumps(res_)[:300])); continue
            exp, got = set(fl["expected"]), set(res_["delivered"])
            mark = "=" if exp == got else "≠"
            fparts.append("%s %s %d/%d" % (fl["kind"], mark, len(got), len(exp)))
            if exp != got:
                details.append({"file": f["file"], "col": c, "sql": fl["sql"], "expected": len(exp), "delivered": len(got),
                                "missing": sorted(exp - got)[:8], "n_missing": len(exp - got),
                                "extra": sorted(got - exp)[:8], "n_extra": len(got - exp)})
        # values
        v = r["values"][c]
        if "panic" in v:
            val = "PANIC " + v["panic"]
        elif v.get("projection") == "refused":
            val = "projection refused (%s)" % v["error"]["variant"]
        elif "values" not in v:
            val = "ERROR " + json.dumps(v)[:300]
        else:
            want, got = f["values"][c], v["values"]
            diff = [(k, want[k], got.get(k)) for k in want if want[k] != got.get(k)]
            val = "exact (%d rows, emitted %s)" % (v["rows"], [x for x in v["emitted_schema"] if x.startswith(c + ":")]) if not diff else \
                  "CHANGED in %d of %d rows (emitted %s)" % (len(diff), len(want), [x for x in v["emitted_schema"] if x.startswith(c + ":")])
            if diff:
                details.append({"file": f["file"], "col": c, "value_diffs": [(k, str(a)[:80], str(b)[:80]) for k, a, b in diff[:6]], "n": len(diff)})
        # colour by: only a Utf8 column is a match key (renderer/style-ts/src/style.ts:46)
        if s and s["projectable"] and s["arrow_type"] in ("Utf8", "LargeUtf8", "Utf8View") and "values" in v:
            want_d = sorted({x[2:] if x else x for x in f["values"][c].values() if x is not None})
            got_d = sorted({x[2:] for x in v["values"].values() if x is not None})
            colour = "cats %s (found %d; pyarrow distinct %d)%s" % ("=" if got_d[:CAT_MAX] == want_d[:CAT_MAX] else "≠", len(got_d), len(want_d),
                                                                    "" if len(got_d) <= CAT_MAX else "; %d draw as Other" % (len(got_d) - CAT_MAX))
            if got_d != want_d:
                details.append({"file": f["file"], "col": c, "colour_engine": [g[:40] for g in got_d], "colour_pyarrow": [g[:40] for g in want_d]})
        elif s and s["projectable"]:
            colour = "not a match key (%s)" % s["arrow_type"]
        else:
            colour = "not offered (not projectable)"
        rows.append((f["file"], c + " : " + typ, adm, "; ".join(fparts), colour, val, ""))
    tr = r["table_request"]
    rows.append((f["file"], "(Table/Colour-by request, %d cols)" % len(tr["columns"]), "", "", "", json.dumps(tr["result"])[:200], ""))

print("| file | column : type | admission | filter (kind, = or ≠, delivered/expected) | colour by | values |")
print("|---|---|---|---|---|---|")
for x in rows:
    print("| " + " | ".join(str(y).replace("|", "\\|") for y in x[:6]) + " |")
print()
print("DETAILS")
for d in details:
    print(json.dumps(d, ensure_ascii=False)[:1200])
=== END ===