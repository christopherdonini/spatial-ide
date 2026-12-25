// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! Seeded GeoParquet fixture writer — **test support, feature-gated, never the shipped path**.
//!
//! `docs/02` scopes this module to "DuckDB + Arrow, connectors, CRS engine, data doctor"; a
//! synthetic generator is none of those. It lives behind the `fixture` feature so it cannot be
//! reached by accident, mirroring the line `protocol/transport-bakeoff/src/producer.rs` draws from
//! the other side.
//!
//! What it writes is a **GeoParquet 1.1** file of the shape real files have: WKB geometry, a
//! covering `bbox` struct column, and the CRS as PROJJSON in the file's `geo` key. The polygons are
//! irregular — vertex counts vary per feature and some carry holes — because a fixed-width payload
//! is exactly what the transport work has already been measured on, and it is not what a cadastral
//! layer looks like.
//!
//! The generator and its seed are committed; the file it produces is not (`.gitignore`).
//!
//! **The PROJJSON is a fixture.** It is transcribed from EPSG:2056's published definition, and
//! nothing in this crate interprets its conversion parameters — the engine performs no transform.
//! It is not a substitute for PROJ, and no test in this repository treats it as a CRS oracle
//! (`docs/08`, test-oracle separation).

use std::fs::File;
use std::path::Path;
use std::sync::Arc;

use arrow::array::{
    ArrayRef, BinaryBuilder, Float64Array, Float64Builder, Int16Array, Int32Array, Int64Builder,
    Int8Array, StringBuilder, StructArray, UInt16Array, UInt32Array, UInt64Builder, UInt8Array,
};
use arrow::datatypes::{DataType, Field, Fields, Schema};
use arrow::record_batch::RecordBatch;
use parquet::arrow::ArrowWriter;
use parquet::basic::Compression;
use parquet::file::metadata::KeyValue;
use parquet::file::properties::{EnabledStatistics, WriterProperties};

use duckdb::Connection;

use crate::cancel::CancelToken;
use crate::error::{EngineError, Result};
use crate::wkb::encode_polygon;

pub const LV95_PROJJSON: &str = include_str!("../tests/data/epsg2056.projjson");

/// Open an in-memory DuckDB connection configured exactly as a product engine connection is.
///
/// **Test-support only** (feature `fixture`, never shipped) — the fixture-generating unit tests
/// already use this module for that reason (see the module's own header). `engine/tests/*.rs`
/// integration tests read back the files this module writes with their own raw
/// `duckdb::Connection::open_in_memory()`, which carries the compiled autoload/autoinstall-ON
/// defaults `pool::configure_connection` exists to turn off
/// (`engine/EXTENSION-AUTOLOAD-PREREGISTRATION.md`): a future test naming a non-built-in extension
/// on such a connection would fetch it from the network in CI. This is the one place a test opens
/// such a connection; every `engine/tests/*.rs` site routes through it instead of repeating
/// `Connection::open_in_memory()` and the configuration call separately.
pub fn configured_connection() -> Result<Connection> {
    let conn = Connection::open_in_memory().map_err(|e| EngineError::ConnectionSetup {
        detail: format!("open: {e}"),
    })?;
    crate::pool::configure_connection(&conn)?;
    Ok(conn)
}

/// The EPSG:2056 (LV95) working domain the fixture is drawn in.
pub const E_LO: f64 = 2_600_000.0;
pub const N_LO: f64 = 1_200_000.0;

/// The degrees domain [`CoordinateDomain::Wgs84Degrees`] draws in — a patch over the same part of
/// Switzerland the LV95 domain covers, so the two differ in units and not in subject.
pub const LON_LO: f64 = 7.0;
pub const LAT_LO: f64 = 46.0;

/// The units the fixture's coordinates are written in.
///
/// **An enum, not a flag**, and defaulted to the metre domain every earlier fixture was drawn in,
/// so an existing spec produces the file it always produced, byte for byte. Brief A's P1 fixtures
/// F-1, F-4, F-5 and F-6 need coordinates inside ±180/±90 — a real file, not a hand-written
/// metadata map, is what the admission rules are asserted against here as everywhere else.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum CoordinateDomain {
    /// Metres in the LV95 working domain: outside ±180/±90 on both axes.
    Lv95Metres,
    /// Degrees: longitude/latitude inside ±180/±90.
    Wgs84Degrees,
}

impl CoordinateDomain {
    /// `(x_lo, y_lo, cell)` — the grid the parcels tile.
    fn grid(self) -> (f64, f64, f64) {
        match self {
            Self::Lv95Metres => (E_LO, N_LO, 40.0),
            // ~4e-4 degrees is the same order as 40 m at this latitude; the exact figure matters
            // only in that every parcel stays well inside the domain.
            Self::Wgs84Degrees => (LON_LO, LAT_LO, 0.0004),
        }
    }
}

/// Whether the parquet writer writes column statistics.
///
/// F-6 needs a file whose covering columns carry none, so that R-S1's `metadata` level is
/// unavailable and its `sample` level is the one reached. Defaulted to the writer's own behaviour,
/// which is left untouched — the setter is not called at all in that case, so no existing fixture's
/// bytes move.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum StatisticsMode {
    /// The parquet writer's own default.
    WriterDefault,
    /// `EnabledStatistics::None`.
    Disabled,
}

/// How the fixture declares (or fails to declare) its CRS. Each variant exists because a test
/// needs a real file exercising that admission path — a refusal asserted against a hand-written
/// JSON string is not the same as a refusal asserted against a file.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum CrsMode {
    /// `crs` is the EPSG:2056 PROJJSON. The ordinary case.
    DeclaredLv95,
    /// The `crs` key is absent. GeoParquet's own rule calls this OGC:CRS84, and since Brief A's P1
    /// this engine applies that rule — under a spec version whose text is pinned in-tree — and
    /// records the admission as `crs:format-default`.
    AbsentKey,
    /// `"crs": null` — the spec's explicit "no CRS".
    ExplicitNull,
    /// A definition with an `id` but no `coordinate_system`, so axis order cannot be established.
    NoCoordinateSystem,
    /// EPSG:4326 with its official (latitude, longitude) axis order.
    DeclaredLatLonFirst,
    /// A complete, usable LV95 definition with **no `id`** — no authority and no code.
    ///
    /// Legal PROJJSON, and the case that makes `crs::DEFINITION_ONLY` exist: the engine can read
    /// the definition and establish axis order, but has no identifier to name it by. Every such
    /// dataset shares the same placeholder, so ADR-015 §7.3 refuses a viewport that echoes it.
    DefinitionOnlyNoId,
    /// **OGC:CRS84, x-first, `"unit": "degree"` on both axes in PROJJSON's string form.**
    ///
    /// The shape the compatibility corpus's own CRS84 file carries (`geoparquet-spec/example…`:
    /// axes `Geodetic longitude` / `Geodetic latitude`, directions `east`/`north`), so the
    /// geographic-degrees instance is exercised against a real file written from a definition of
    /// the shape real files declare.
    DeclaredCrs84Degrees,
    /// As [`Self::DeclaredCrs84Degrees`], with the unit in PROJJSON's **object** form
    /// (`{"type": "AngularUnit", "name": "degree", …}`) — the same declaration written the other
    /// way, and it must record the same unit.
    DeclaredCrs84DegreesObjectUnit,
    /// EPSG:2056's definition with its **coordinate-system** axes' units in object form
    /// (`{"type": "LinearUnit", "name": "metre", …}`); every other member, including the
    /// `"unit": "degree"` its conversion parameters and its `base_crs` axes carry, is untouched.
    DeclaredLv95ObjectUnit,
    /// A definition whose two axes declare **different** units — degree on the first, metre on the
    /// second. Legal enough to parse and to establish an axis order from; no single unit follows
    /// from it.
    DeclaredAxisUnitsDisagree,
    /// As [`Self::DeclaredCrs84Degrees`] with **no `unit` member on either axis**. PROJJSON in the
    /// wild is not always complete, and a missing member is not a licence to assume one.
    DeclaredAxisUnitAbsent,
    /// **[`Self::DeclaredCrs84Degrees`]'s definition with only its `id` changed** — to EPSG:2056,
    /// the identifier of a metre CRS. Every axis, direction and unit is byte-identical to that
    /// mode's; the identifier is the single difference, which is what makes it the fixture for
    /// "a unit is read from the definition, never from the identifier string".
    DeclaredCrs84DegreesWithLv95Identifier,
}

/// Whether the fixture carries a categorical attribute column.
///
/// **An enum, not a bool**, on the `IndexUse` precedent in `stream.rs`: a call site reads which
/// policy is in force without knowing which way round a flag goes, and adding a second attribute
/// shape later is a compile error at every site rather than a silent reinterpretation.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum AttributeMode {
    /// `[id, bbox?, geometry]` — the shape every earlier fixture had, byte for byte.
    None,
    /// Adds a nullable `zone` text column: four declared values and NULL, five outcomes.
    ///
    /// **NULL is not optional.** A style must declare `on_null` and `on_unmatched`, and a fixture
    /// whose acceptance run never produces a NULL would leave a mandatory declaration with no
    /// evidence behind it — the standing this repository refuses everywhere else.
    CategoricalZone,
    /// B1 §3: seven columns, in file order — `zone` (text, with NULLs, [`zone_for`]), `area`
    /// (`Float64`, [`area_for`]), `f32` (`Float32`, [`f32_for`]), `i64` (`Int64`, [`i64_for`]),
    /// `flag` (`Boolean`, [`flag_for`]), `d32` (`Date32`, [`date32_for`]), `text` (text, ~1 KiB,
    /// [`text_for`]). `CategoricalZone` carries only `zone` (F13); every other admitted-or-refused
    /// type B1's tests need comes from this variant instead of a second `zone`-only mode.
    MultiType,
    /// FX-1 ("FILTER-BIND-COERCIONS-PREREGISTRATION.md" section 3): `id` (`UInt64`) plus twelve
    /// columns -- `zone` (`Utf8`), `flag` (`Boolean`), `i8`, `i16`, `i32`, `i64`, `u8`, `u16`,
    /// `u32`, `u64` (the eight integer widths), `f32` (`Float32`), `f64` (`Float64`) -- for the
    /// type walk's own corpus (`engine/tests/filter_type_admission.rs`). Row `id` takes witness
    /// `[id % len]` of each column's own declared list (`FILTER_WITNESS_*` below), a pure function
    /// of `id` alone -- unlike every other column here, no `(seed, id)` hash, because FX-1's whole
    /// point is the declared witness set, not a derived one. Dev-feature-gated with no shipped-
    /// build caller -- the caller rule's own precedent, `MultiType`.
    FilterWitness,
}

/// FX-1's `zone` column witness list (section 3) -- thirteen values, cycled by `id % 13`: a plain
/// word, digit strings, a decimal string, boolean-shaped strings, the empty string, whitespace-
/// padded, a huge digit string, `NaN`/`inf` spellings, and `NULL`.
pub const FILTER_WITNESS_VARCHAR: [Option<&str>; 13] = [
    Some("civic"),
    Some("1"),
    Some("-1"),
    Some("1.5"),
    Some("true"),
    Some("t"),
    Some(""),
    Some(" 7 "),
    Some("300"),
    Some("9223372036854775808"),
    Some("NaN"),
    Some("inf"),
    None,
];

/// FX-1's `flag` column witness list (section 3): true, false, NULL.
pub const FILTER_WITNESS_FLAG: [Option<bool>; 3] = [Some(true), Some(false), None];

/// FX-1's `i8` column witness list (section 3): the type's minimum, negative one, 0, 1 and maximum.
pub const FILTER_WITNESS_I8: [i8; 5] = [i8::MIN, -1, 0, 1, i8::MAX];
/// FX-1's `i16` column witness list (section 3).
pub const FILTER_WITNESS_I16: [i16; 5] = [i16::MIN, -1, 0, 1, i16::MAX];
/// FX-1's `i32` column witness list (section 3), plus 16777217 (2^24 + 1, the first integer a
/// `REAL` cannot represent exactly).
pub const FILTER_WITNESS_I32: [i32; 6] = [i32::MIN, -1, 0, 1, 16_777_217, i32::MAX];
/// FX-1's `i64` column witness list (section 3), plus 9007199254740993 (2^53 + 1, the first
/// integer a `DOUBLE` cannot represent exactly).
pub const FILTER_WITNESS_I64: [i64; 6] = [i64::MIN, -1, 0, 1, 9_007_199_254_740_993, i64::MAX];
/// FX-1's `u8` column witness list (section 3).
pub const FILTER_WITNESS_U8: [u8; 3] = [0, 1, u8::MAX];
/// FX-1's `u16` column witness list (section 3).
pub const FILTER_WITNESS_U16: [u16; 3] = [0, 1, u16::MAX];
/// FX-1's `u32` column witness list (section 3), plus 16777217.
pub const FILTER_WITNESS_U32: [u32; 4] = [0, 1, 16_777_217, u32::MAX];
/// FX-1's `u64` column witness list (section 3), plus 9007199254740993.
pub const FILTER_WITNESS_U64: [u64; 4] = [0, 1, 9_007_199_254_740_993, u64::MAX];
/// FX-1's `f32` (`REAL`) column witness list (section 3): 0.1, negative zero, 16777216 (2^24, the
/// boundary `FILTER_WITNESS_I32`'s 16777217 sits one past), `f32::MAX`, inf, -inf, nan, 1e10.
pub const FILTER_WITNESS_F32: [f32; 8] = [
    0.1,
    -0.0,
    16_777_216.0,
    f32::MAX,
    f32::INFINITY,
    f32::NEG_INFINITY,
    f32::NAN,
    1e10,
];
/// FX-1's `f64` (`DOUBLE`) column witness list (section 3): 0.1, 9007199254740993 (2^53 + 1),
/// `f64::MAX`, inf, -inf, nan, 1e20.
pub const FILTER_WITNESS_F64: [f64; 7] = [
    0.1,
    9_007_199_254_740_993.0,
    f64::MAX,
    f64::INFINITY,
    f64::NEG_INFINITY,
    f64::NAN,
    1e20,
];

/// FX-1's `[id % len]` witness rule (section 3), shared by every `FILTER_WITNESS_*` accessor below.
fn witness<T: Copy>(list: &[T], id: u64) -> T {
    list[(id % list.len() as u64) as usize]
}

/// FX-1's `zone` value for row `id`.
pub fn filter_witness_varchar(id: u64) -> Option<&'static str> {
    witness(&FILTER_WITNESS_VARCHAR, id)
}
/// FX-1's `flag` value for row `id`.
pub fn filter_witness_flag(id: u64) -> Option<bool> {
    witness(&FILTER_WITNESS_FLAG, id)
}
/// FX-1's `i8` value for row `id`.
pub fn filter_witness_i8(id: u64) -> i8 {
    witness(&FILTER_WITNESS_I8, id)
}
/// FX-1's `i16` value for row `id`.
pub fn filter_witness_i16(id: u64) -> i16 {
    witness(&FILTER_WITNESS_I16, id)
}
/// FX-1's `i32` value for row `id`.
pub fn filter_witness_i32(id: u64) -> i32 {
    witness(&FILTER_WITNESS_I32, id)
}
/// FX-1's `i64` value for row `id`.
pub fn filter_witness_i64(id: u64) -> i64 {
    witness(&FILTER_WITNESS_I64, id)
}
/// FX-1's `u8` value for row `id`.
pub fn filter_witness_u8(id: u64) -> u8 {
    witness(&FILTER_WITNESS_U8, id)
}
/// FX-1's `u16` value for row `id`.
pub fn filter_witness_u16(id: u64) -> u16 {
    witness(&FILTER_WITNESS_U16, id)
}
/// FX-1's `u32` value for row `id`.
pub fn filter_witness_u32(id: u64) -> u32 {
    witness(&FILTER_WITNESS_U32, id)
}
/// FX-1's `u64` value for row `id`.
pub fn filter_witness_u64(id: u64) -> u64 {
    witness(&FILTER_WITNESS_U64, id)
}
/// FX-1's `f32` value for row `id`.
pub fn filter_witness_f32(id: u64) -> f32 {
    witness(&FILTER_WITNESS_F32, id)
}
/// FX-1's `f64` value for row `id`.
pub fn filter_witness_f64(id: u64) -> f64 {
    witness(&FILTER_WITNESS_F64, id)
}

/// Whether the fixture's parquet footer declares license metadata.
///
/// Same reason `CrsMode` and `IdentityMode` exist: an admission path is exercised against a **real
/// file** rather than a hand-written metadata map. The publisher's `declared-by-source` branch was
/// unreachable from any test before this, because it reads keys only a real footer can carry.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum LicenseMode {
    /// No license keys at all — the common case, and what every earlier fixture wrote.
    NotDeclared,
    /// `license`, `attribution` and `redistribution: permitted`.
    DeclaredBySource,
    /// **`attribution` and `redistribution`, and no `license` key at all.**
    ///
    /// The three keys are independent, so this is an ordinary real-world shape rather than a corner
    /// — and it is the one the publisher used to answer with an invented `"(unnamed)"` license name.
    /// ADR-017 Corrigendum 1 makes it `license: null`, and this mode is how that arm is reached
    /// through a real footer instead of a hand-built `SourceLicense`.
    AttributionWithoutLicenseName,
    /// `redistribution: forbidden`, which publishing must refuse: a static bundle is a
    /// redistributed copy.
    ForbidsRedistribution,
}

/// The `zone` column's values. Four, so an acceptance style declaring cases for **two** of them
/// exercises matched, unmatched and NULL in one run.
pub const ZONE_VALUES: [&str; 4] = ["residential", "industrial", "agricultural", "civic"];

/// Salt separating the categorical stream from the geometry stream.
const ZONE_SALT: u64 = 0x2056_5A4F_4E45_0001;

/// The zone of feature `id`, as a **pure function of `(seed, id)`**.
///
/// This is the load-bearing property and it is not a style preference. Drawing the category from the
/// generator's shared `SplitMix64` would consume draws and shift every subsequent `parcel()` — the
/// vertex counts, the jitter, the interior rings, `coord_bits_xor` and `extent` — so a fixture with
/// a `zone` column would no longer carry the geometry of the fixture without one, and
/// `kernel/RESULTS.md`'s third section pins that geometry by seed and by exact vertex and byte
/// counts. Deriving from `(seed, id)` alone keeps the geometry **bit-identical by construction**.
///
/// It also makes the value a function of the *feature* rather than of its position, so it survives
/// chunk boundaries, row-group order, and the `ORDER BY` the publish path adds — the same property
/// ADR-016 §4 requires of anything identity-adjacent, for the same reason.
pub fn zone_for(seed: u64, id: u64) -> Option<&'static str> {
    let mut z = (seed ^ ZONE_SALT).wrapping_add(id.wrapping_mul(0x9E37_79B9_7F4A_7C15));
    z = (z ^ (z >> 30)).wrapping_mul(0xBF58_476D_1CE4_E5B9);
    z = (z ^ (z >> 27)).wrapping_mul(0x94D0_49BB_1331_11EB);
    z ^= z >> 31;
    match (z % 5) as usize {
        4 => None,
        k => Some(ZONE_VALUES[k]),
    }
}

/// One SplitMix64 step over `(seed, salt, id)`, shared by every `AttributeMode::MultiType` column
/// below — same reason `zone_for` gives: a pure function of `(seed, id)` that never touches the
/// shared generator `rng`, so a fixture carrying these columns has bit-identical geometry to one
/// without them.
fn attr_hash(seed: u64, salt: u64, id: u64) -> u64 {
    let mut z = (seed ^ salt).wrapping_add(id.wrapping_mul(0x9E37_79B9_7F4A_7C15));
    z = (z ^ (z >> 30)).wrapping_mul(0xBF58_476D_1CE4_E5B9);
    z = (z ^ (z >> 27)).wrapping_mul(0x94D0_49BB_1331_11EB);
    z ^ (z >> 31)
}

const AREA_SALT: u64 = 0x2056_4152_4541_0001;
const F32_SALT: u64 = 0x2056_4633_3200_0001;
const I64_SALT: u64 = 0x2056_4936_3400_0001;
const FLAG_SALT: u64 = 0x2056_464C_4147_0001;
const DATE32_SALT: u64 = 0x2056_4433_3200_0001;
const TEXT_SALT: u64 = 0x2056_5445_5854_0001;

/// `AttributeMode::MultiType`'s `area` column: a plot area in square metres, in `[10.0, 10_000.0)`.
pub fn area_for(seed: u64, id: u64) -> f64 {
    let h = attr_hash(seed, AREA_SALT, id);
    10.0 + (h as f64 / u64::MAX as f64) * (10_000.0 - 10.0)
}

/// `AttributeMode::MultiType`'s `f32` column's three declared stored values (E-20: `f32 = 0.1` and
/// `f32 > 0.1` are pinned against these, not against an arbitrary spread) — one below, one equal to,
/// and one above the literal `0.1` an admitted predicate compares it with.
pub const F32_VALUES: [f32; 3] = [0.05, 0.1, 0.2];

/// `AttributeMode::MultiType`'s `f32` column, drawn from [`F32_VALUES`].
pub fn f32_for(seed: u64, id: u64) -> f32 {
    F32_VALUES[(attr_hash(seed, F32_SALT, id) % F32_VALUES.len() as u64) as usize]
}

/// `AttributeMode::MultiType`'s `i64` column: a signed value that is neither `id` nor a simple
/// affine function of it, so a projection test cannot mistake it for the identity column.
pub fn i64_for(seed: u64, id: u64) -> i64 {
    (attr_hash(seed, I64_SALT, id) as i64).wrapping_sub(1i64 << 40)
}

/// `AttributeMode::MultiType`'s `flag` column.
pub fn flag_for(seed: u64, id: u64) -> bool {
    attr_hash(seed, FLAG_SALT, id).is_multiple_of(2)
}

/// `AttributeMode::MultiType`'s `d32` column: days since the Unix epoch, in a plausible calendar
/// range. `Date32` is admitted for display and shown as year, month and day; the filter and a
/// bundle refuse it by name. The oracle of `e2e/attributes.mjs` reads this column's text through
/// DuckDB, and the unit tests assert only its refusal by the filter.
pub fn date32_for(seed: u64, id: u64) -> i32 {
    (18_000 + (attr_hash(seed, DATE32_SALT, id) % 3650)) as i32
}

/// `AttributeMode::MultiType`'s `text` column: about 1 KiB per row, deterministic, never touching
/// `rng` — see [`zone_for`]'s doc for why that property matters here as much as it does there.
pub fn text_for(seed: u64, id: u64) -> String {
    let mut s = format!("row-{id:020}-");
    let mut h = attr_hash(seed, TEXT_SALT, id);
    while s.len() < 1024 {
        h = attr_hash(seed, TEXT_SALT, h);
        s.push_str(&format!("{h:016x}"));
    }
    s.truncate(1024);
    s
}

#[derive(Clone, Debug, PartialEq)]
pub struct FixtureSpec {
    pub features: usize,
    /// Average vertices per feature; actual counts vary per feature around this value.
    pub avg_vertices: usize,
    /// Every n-th feature gets an interior ring. `0` disables holes.
    pub hole_every: usize,
    pub seed: u64,
    pub crs_mode: CrsMode,
    pub with_covering_bbox: bool,
    /// Rows per **write call**. Bounds the uninterruptible window during generation.
    ///
    /// **Not the row-group size** — that is [`Self::row_group_rows`], and conflating the two is the
    /// mistake this comment used to invite: `chunk` says how much is built in memory before a
    /// `write`, and the parquet writer buffers *across* writes until its own row-group limit.
    pub chunk: usize,
    /// Rows per parquet **row group**, passed to `WriterProperties::set_max_row_group_size`.
    ///
    /// **This is a memory decision, not a layout preference.** `ArrowWriter` defaults to 1 048 576
    /// rows per row group and buffers every column's encoded data until it flushes — so at the 5 GB
    /// class that default holds well over a gigabyte before the first flush, which no bound in this
    /// file could honour.
    ///
    /// **Defaulted to the writer's own 1 048 576 so every existing fixture stays byte-identical.**
    /// `kernel/RESULTS.md` pins fixture geometry by exact byte counts, and silently changing the
    /// row-group size would move those bytes for reasons unrelated to any measurement. A cut that
    /// needs a different value registers it.
    pub row_group_rows: usize,
    /// How the fixture carries feature identity. Exists so ADR-016's admission policy is exercised
    /// against real files rather than against hand-written schemas.
    pub identity: IdentityMode,
    /// Whether a categorical attribute column is written. Defaults to `None`, so every existing
    /// spec produces the file it always produced.
    pub attributes: AttributeMode,
    /// Whether the footer declares license metadata. Defaults to `NotDeclared`.
    pub license: LicenseMode,
    /// The units the coordinates are written in. Defaults to the metre domain every earlier
    /// fixture used.
    pub domain: CoordinateDomain,
    /// Whether the `geo` column metadata carries a `bbox` member.
    ///
    /// **What is written is the grid's own bound, not the observed extent** — the `geo` key is
    /// written into the writer's properties before a single parcel exists, so the observed extent
    /// is not knowable at that point. A bbox is an outer bound and this one is a true outer bound
    /// of every parcel drawn (each stays inside its own cell); it is not the tightest one, and this
    /// comment is the only place that claim is made.
    pub with_geo_bbox: bool,
    /// Whether the writer writes column statistics. Defaults to the writer's own behaviour.
    pub statistics: StatisticsMode,
    /// Whether the covering's field paths name a column the schema does not contain — R-S3's case,
    /// and the shape the compatibility corpus's `covering-absent-columns` mutation has. The `bbox`
    /// column is still written; only the `geo` metadata's paths point elsewhere.
    pub covering_names_absent_column: bool,
    /// The `geo.version` string written into the footer. Defaults to `1.1.0`, which every earlier
    /// fixture wrote; a spec exercising R-C1's unpinned-version branch sets its own.
    pub geo_version: String,
    /// What the geometry column holds. Defaults to the irregular Polygon every earlier fixture
    /// wrote, byte for byte (`engine/tests/polygon_wire_golden.rs` pins the default fixture's hash).
    pub geometry: GeometryMode,
    /// What the `geo` metadata declares for `geometry_types`. Defaults to `["Polygon"]`.
    pub declared_types: DeclaredTypes,
}

/// What a fixture's geometry column holds (MP-1 preregistration §2, E9).
#[derive(Clone, Debug, PartialEq)]
pub enum GeometryMode {
    /// One irregular Polygon per feature, from the seeded generator. The default.
    Polygon,
    /// These WKB rows, verbatim and in order, one per feature; [`FixtureSpec::features`] is
    /// ignored. A row need not be valid WKB, which is how a test writes a hostile one. Rows carry
    /// no covering `bbox`, so `with_covering_bbox` must be `false`, and the facts that describe the
    /// generated geometry (`vertices`, `rings`, `extent` and the rest) are not computed.
    Rows(Vec<Vec<u8>>),
    /// These WKB rows with the covering bounds each declares, `[xmin, ymin, xmax, ymax]`, so a
    /// fixture can carry a covering (points-cut preregistration §2, E-P9). Otherwise as
    /// [`GeometryMode::Rows`]: the rows are written verbatim, [`FixtureSpec::features`] is ignored,
    /// and the facts that describe generated geometry are not computed. The bounds are written as
    /// given; they are not checked against the rows.
    RowsWithBounds(Vec<(Vec<u8>, [f64; 4])>),
}

/// What a fixture's `geo` metadata declares for the column's `geometry_types`.
#[derive(Clone, Debug, PartialEq)]
pub enum DeclaredTypes {
    /// `["Polygon"]`. The default.
    Polygon,
    /// The value as JSON text, written verbatim: `[]`, `["Polygon","MultiPolygon"]`, or a value
    /// that is not a list of names.
    Json(String),
    /// No `geometry_types` key at all.
    Absent,
}

/// How the fixture carries feature identity.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum IdentityMode {
    /// A unique `id` column. The ordinary case.
    NativeUnique,
    /// A unique key under a different name (`parcel_key`), and **no `id` column at all** — the
    /// shape most real GeoParquet has; a single file of it opens on the session tier (R-I3).
    ForeignKeyColumn,
    /// An `id` column that repeats a value. Legal parquet, admitted by a
    /// column-exists-and-is-an-integer check, and fatal to ADR-010 rule 2's indirection.
    DuplicateIds,
    /// An `id` column holding a **string**. No transform reaches u64 without inventing one.
    StringIds,
    /// A signed `id` column holding negative values.
    NegativeIds,
    /// A unique `id` column whose values exceed 2^53, so a JS consumer narrowing to `Number`
    /// would collide (ADR-016 §7).
    HugeIds,
    /// A string `id` column (`key-{n}`, as `StringIds`) **beside** a unique `parcel_key` `UInt64`
    /// (`n`) — a file that still refuses on its `id` and offers a column to declare.
    StringIdsBesideParcelKey,
    /// An identity column written natively at an 8, 16 or 32-bit integer width, through the same
    /// writer as every other mode: the file is what a producer writes, not a UInt64 file cast
    /// afterwards.
    ///
    /// `width` is the column's Arrow type. `column` is `id`, or `parcel_key` with **no `id` column**
    /// in the file (as [`Self::ForeignKeyColumn`]). `values` is what each row holds. The row index
    /// seeds the geometry exactly as it does for [`Self::NativeUnique`], so a narrow file's rows
    /// differ from that mode's only in the identity column.
    ///
    /// **It refuses, and never wraps.** `generate` returns `EngineError::Source` before the first
    /// row when the row count (`features`, or the number of explicit rows under
    /// `GeometryMode::Rows` and `GeometryMode::RowsWithBounds`) exceeds what `width` can hold (its
    /// maximum plus one), or when `values` is `Negative` and `width` is unsigned, and
    /// `write_geoparquet_cancellable` then removes the partial file. A value that does not fit its
    /// width is an error in `narrow_array` as well.
    NarrowInteger {
        width: NarrowWidth,
        column: NarrowColumn,
        values: NarrowValues,
    },
    /// A **nullable** identity column written at any of the eight integer widths admission takes,
    /// through the same writer as every other mode. `column` is `id`, or `parcel_key` with no `id`
    /// column in the file (as [`Self::NarrowInteger`]). Row `r` holds `r`, except as `values`
    /// says ([`NullBearingValues`]); the field is declared nullable whatever the values, so a file
    /// holding no null is still a nullable column.
    ///
    /// **It refuses, and never wraps**, before the first row, as [`Self::NarrowInteger`] does: when
    /// the row count exceeds what `width` holds, and for [`NullBearingValues::OneNullAndANegative`]
    /// on an unsigned width.
    NullBearing {
        width: NullBearingWidth,
        column: NarrowColumn,
        values: NullBearingValues,
    },
}

/// The Arrow type of an [`IdentityMode::NarrowInteger`] column: the three signed and the three
/// unsigned integer widths narrower than 64 bits.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum NarrowWidth {
    Int8,
    Int16,
    Int32,
    UInt8,
    UInt16,
    UInt32,
}

/// The column an [`IdentityMode::NarrowInteger`] file writes its identity into.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum NarrowColumn {
    /// The native `id`.
    Id,
    /// `parcel_key`, with no `id` column in the file.
    ParcelKey,
}

/// The values an [`IdentityMode::NarrowInteger`] column holds.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum NarrowValues {
    /// The width's maximum minus the row index: the first row holds the maximum, and the values
    /// are unique and non-negative.
    TopOfRange,
    /// Minus the row index, minus one (-1, -2, ...). A signed width only.
    Negative,
}

impl NarrowWidth {
    /// The Arrow type the column is written as.
    fn data_type(self) -> DataType {
        match self {
            Self::Int8 => DataType::Int8,
            Self::Int16 => DataType::Int16,
            Self::Int32 => DataType::Int32,
            Self::UInt8 => DataType::UInt8,
            Self::UInt16 => DataType::UInt16,
            Self::UInt32 => DataType::UInt32,
        }
    }

    /// The width's maximum value, as an `i64`: every one of the six widths' ranges fits one.
    fn max(self) -> i64 {
        match self {
            Self::Int8 => i64::from(i8::MAX),
            Self::Int16 => i64::from(i16::MAX),
            Self::Int32 => i64::from(i32::MAX),
            Self::UInt8 => i64::from(u8::MAX),
            Self::UInt16 => i64::from(u16::MAX),
            Self::UInt32 => i64::from(u32::MAX),
        }
    }

    fn is_signed(self) -> bool {
        matches!(self, Self::Int8 | Self::Int16 | Self::Int32)
    }
}

/// The value row `row` holds under `values`, as an `i64`.
fn narrow_value(width: NarrowWidth, values: NarrowValues, row: u64) -> i64 {
    match values {
        NarrowValues::TopOfRange => width.max() - row as i64,
        NarrowValues::Negative => -(row as i64) - 1,
    }
}

/// The refusals made before a narrow identity is written: negative values on an unsigned width,
/// and a `features` count above the width's maximum plus one. That is the number of distinct
/// values from the maximum down to zero, and from -1 down to a signed width's minimum.
fn narrow_refusal(width: NarrowWidth, values: NarrowValues, features: usize) -> Result<()> {
    if values == NarrowValues::Negative && !width.is_signed() {
        return Err(EngineError::Source(format!(
            "a narrow identity of negative values needs a signed width; {width:?} is unsigned"
        )));
    }
    let capacity = width.max() as u64 + 1;
    if features as u64 > capacity {
        return Err(EngineError::Source(format!(
            "{features} features do not fit {width:?} identity values ({capacity} at most)"
        )));
    }
    Ok(())
}

/// The column's array at `width`. A value that does not fit the width is an error here too, never a
/// wrapped value.
fn narrow_array(width: NarrowWidth, values: &[i64]) -> Result<ArrayRef> {
    fn narrowed<T: TryFrom<i64>>(values: &[i64]) -> Result<Vec<T>> {
        values
            .iter()
            .map(|v| {
                T::try_from(*v).map_err(|_| {
                    EngineError::Source(format!("identity value {v} does not fit its width"))
                })
            })
            .collect()
    }
    Ok(match width {
        NarrowWidth::Int8 => Arc::new(Int8Array::from(narrowed::<i8>(values)?)) as ArrayRef,
        NarrowWidth::Int16 => Arc::new(Int16Array::from(narrowed::<i16>(values)?)),
        NarrowWidth::Int32 => Arc::new(Int32Array::from(narrowed::<i32>(values)?)),
        NarrowWidth::UInt8 => Arc::new(UInt8Array::from(narrowed::<u8>(values)?)),
        NarrowWidth::UInt16 => Arc::new(UInt16Array::from(narrowed::<u16>(values)?)),
        NarrowWidth::UInt32 => Arc::new(UInt32Array::from(narrowed::<u32>(values)?)),
    })
}

/// The Arrow type of an [`IdentityMode::NullBearing`] column: the eight integer widths admission
/// takes, the six of [`NarrowWidth`] and the two 64-bit ones.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum NullBearingWidth {
    Int8,
    Int16,
    Int32,
    Int64,
    UInt8,
    UInt16,
    UInt32,
    UInt64,
}

/// What an [`IdentityMode::NullBearing`] column holds. Row `r` holds `r` unless stated.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum NullBearingValues {
    /// Every row holds its own index; the column is nullable and holds no null.
    NoNull,
    /// Row 0 is null.
    OneNull,
    /// Row 0 is null and row 2 holds row 1's value.
    OneNullAndARepeat,
    /// Row 0 is null and row 1 holds -1. A signed width only.
    OneNullAndANegative,
    /// Every row is null.
    AllNull,
}

impl NullBearingWidth {
    fn data_type(self) -> DataType {
        match self {
            Self::Int8 => DataType::Int8,
            Self::Int16 => DataType::Int16,
            Self::Int32 => DataType::Int32,
            Self::Int64 => DataType::Int64,
            Self::UInt8 => DataType::UInt8,
            Self::UInt16 => DataType::UInt16,
            Self::UInt32 => DataType::UInt32,
            Self::UInt64 => DataType::UInt64,
        }
    }

    /// The largest value a row can hold at this width, as an `i64`: rows are held as `i64`, so
    /// `UInt64` stops at `i64::MAX` here.
    fn max(self) -> i64 {
        match self {
            Self::Int8 => i64::from(i8::MAX),
            Self::Int16 => i64::from(i16::MAX),
            Self::Int32 => i64::from(i32::MAX),
            Self::UInt8 => i64::from(u8::MAX),
            Self::UInt16 => i64::from(u16::MAX),
            Self::UInt32 => i64::from(u32::MAX),
            Self::Int64 | Self::UInt64 => i64::MAX,
        }
    }

    fn is_signed(self) -> bool {
        matches!(self, Self::Int8 | Self::Int16 | Self::Int32 | Self::Int64)
    }
}

impl NarrowColumn {
    fn field_name(self) -> &'static str {
        match self {
            Self::Id => "id",
            Self::ParcelKey => "parcel_key",
        }
    }
}

/// The value row `row` holds under `values`; `None` is a null.
fn null_bearing_value(values: NullBearingValues, row: u64) -> Option<i64> {
    let own = row as i64;
    match (values, row) {
        (NullBearingValues::NoNull, _) => Some(own),
        (NullBearingValues::AllNull, _) => None,
        (_, 0) => None,
        (NullBearingValues::OneNullAndARepeat, 2) => Some(1),
        (NullBearingValues::OneNullAndANegative, 1) => Some(-1),
        _ => Some(own),
    }
}

/// The refusals made before a null-bearing identity is written, as [`narrow_refusal`] makes its own.
fn null_bearing_refusal(
    width: NullBearingWidth,
    values: NullBearingValues,
    features: usize,
) -> Result<()> {
    if values == NullBearingValues::OneNullAndANegative && !width.is_signed() {
        return Err(EngineError::Source(format!(
            "a null-bearing identity holding a negative value needs a signed width; {width:?} is \
             unsigned"
        )));
    }
    let capacity = width.max() as u64 + 1;
    if features as u64 > capacity {
        return Err(EngineError::Source(format!(
            "{features} features do not fit {width:?} identity values ({capacity} at most)"
        )));
    }
    Ok(())
}

/// The nullable column's array at `width`. A value that does not fit the width is an error here too,
/// never a wrapped value.
fn null_bearing_array(width: NullBearingWidth, values: &[Option<i64>]) -> Result<ArrayRef> {
    fn narrowed<T: TryFrom<i64>>(values: &[Option<i64>]) -> Result<Vec<Option<T>>> {
        values
            .iter()
            .map(|v| {
                v.map(|v| {
                    T::try_from(v).map_err(|_| {
                        EngineError::Source(format!("identity value {v} does not fit its width"))
                    })
                })
                .transpose()
            })
            .collect()
    }
    Ok(match width {
        NullBearingWidth::Int8 => Arc::new(Int8Array::from(narrowed::<i8>(values)?)) as ArrayRef,
        NullBearingWidth::Int16 => Arc::new(Int16Array::from(narrowed::<i16>(values)?)),
        NullBearingWidth::Int32 => Arc::new(Int32Array::from(narrowed::<i32>(values)?)),
        NullBearingWidth::Int64 => {
            Arc::new(arrow::array::Int64Array::from(narrowed::<i64>(values)?))
        }
        NullBearingWidth::UInt8 => Arc::new(UInt8Array::from(narrowed::<u8>(values)?)),
        NullBearingWidth::UInt16 => Arc::new(UInt16Array::from(narrowed::<u16>(values)?)),
        NullBearingWidth::UInt32 => Arc::new(UInt32Array::from(narrowed::<u32>(values)?)),
        NullBearingWidth::UInt64 => {
            Arc::new(arrow::array::UInt64Array::from(narrowed::<u64>(values)?))
        }
    })
}

impl Default for FixtureSpec {
    fn default() -> Self {
        Self {
            features: 5_000,
            avg_vertices: 24,
            hole_every: 7,
            seed: 0x5EED_2056_0000_0002,
            crs_mode: CrsMode::DeclaredLv95,
            with_covering_bbox: true,
            chunk: 4_096,
            // The `ArrowWriter` default, restated rather than left implicit — see the field.
            row_group_rows: 1_048_576,
            identity: IdentityMode::NativeUnique,
            attributes: AttributeMode::None,
            license: LicenseMode::NotDeclared,
            domain: CoordinateDomain::Lv95Metres,
            with_geo_bbox: false,
            statistics: StatisticsMode::WriterDefault,
            covering_names_absent_column: false,
            geo_version: "1.1.0".to_string(),
            geometry: GeometryMode::Polygon,
            declared_types: DeclaredTypes::Polygon,
        }
    }
}

/// What was actually written — the fixture's own facts, so a test asserts against measured
/// quantities rather than against its own expectations of the generator.
#[derive(Clone, Debug, Default)]
pub struct FixtureFacts {
    pub features: usize,
    pub vertices: usize,
    pub rings: usize,
    pub bytes: u64,
    /// Sum of every coordinate's bits, order-independent — a cheap end-to-end identity check that
    /// does not require holding the whole fixture in memory. Compared against the same reduction
    /// computed on what a consumer received.
    pub coord_bits_xor: u64,
    pub min_vertices_per_feature: usize,
    pub max_vertices_per_feature: usize,
    /// Observed `zone` values, in `ZONE_VALUES` order, and the observed NULL count.
    ///
    /// **Counted while writing, never predicted.** A test that asserted "about a fifth are NULL"
    /// against the generator's own intention would be checking the comment; these are what the file
    /// actually holds, in the same doctrine the rest of `FixtureFacts` already follows.
    pub zone_counts: [usize; 4],
    pub zone_nulls: usize,
    /// `(xmin, ymin, xmax, ymax)` in the fixture's CRS — the union of every feature's bbox.
    ///
    /// Reported because a consumer has no metadata endpoint to ask: this slice has no control
    /// plane, so a viewer pointed at a fixture without its extent draws a clipped view and looks
    /// like a bug in the stream.
    pub extent: [f64; 4],
}

struct SplitMix64(u64);

impl SplitMix64 {
    fn next(&mut self) -> u64 {
        self.0 = self.0.wrapping_add(0x9E37_79B9_7F4A_7C15);
        let mut z = self.0;
        z = (z ^ (z >> 30)).wrapping_mul(0xBF58_476D_1CE4_E5B9);
        z = (z ^ (z >> 27)).wrapping_mul(0x94D0_49BB_1331_11EB);
        z ^ (z >> 31)
    }
    fn unit(&mut self) -> f64 {
        (self.next() >> 11) as f64 * (1.0 / (1u64 << 53) as f64)
    }
    fn range(&mut self, lo: f64, hi: f64) -> f64 {
        lo + self.unit() * (hi - lo)
    }
}

fn schema(with_bbox: bool, identity: IdentityMode, attributes: AttributeMode) -> Arc<Schema> {
    let id_field = match identity {
        IdentityMode::ForeignKeyColumn => Field::new("parcel_key", DataType::UInt64, false),
        IdentityMode::StringIds | IdentityMode::StringIdsBesideParcelKey => {
            Field::new("id", DataType::Utf8, false)
        }
        IdentityMode::NegativeIds => Field::new("id", DataType::Int64, false),
        IdentityMode::NarrowInteger { width, column, .. } => Field::new(
            match column {
                NarrowColumn::Id => "id",
                NarrowColumn::ParcelKey => "parcel_key",
            },
            width.data_type(),
            false,
        ),
        IdentityMode::NullBearing { width, column, .. } => {
            Field::new(column.field_name(), width.data_type(), true)
        }
        _ => Field::new("id", DataType::UInt64, false),
    };
    let mut fields = vec![Arc::new(id_field)];
    if identity == IdentityMode::StringIdsBesideParcelKey {
        fields.push(Arc::new(Field::new("parcel_key", DataType::UInt64, false)));
    }
    if with_bbox {
        fields.push(Arc::new(Field::new(
            "bbox",
            DataType::Struct(bbox_fields()),
            false,
        )));
    }
    // Column order is declared, and geometry stays last. File bytes depend on it, so it is a
    // decision rather than an accident of where the code was edited.
    if attributes == AttributeMode::CategoricalZone {
        fields.push(Arc::new(Field::new("zone", DataType::Utf8, true)));
    }
    if attributes == AttributeMode::MultiType {
        // §3's declared file order.
        fields.push(Arc::new(Field::new("zone", DataType::Utf8, true)));
        fields.push(Arc::new(Field::new("area", DataType::Float64, false)));
        fields.push(Arc::new(Field::new("f32", DataType::Float32, false)));
        fields.push(Arc::new(Field::new("i64", DataType::Int64, false)));
        fields.push(Arc::new(Field::new("flag", DataType::Boolean, false)));
        fields.push(Arc::new(Field::new("d32", DataType::Date32, false)));
        fields.push(Arc::new(Field::new("text", DataType::Utf8, false)));
    }
    if attributes == AttributeMode::FilterWitness {
        // FX-1's declared file order (section 3): id, zone, flag, then the eight integer widths,
        // then f32, f64.
        fields.push(Arc::new(Field::new("zone", DataType::Utf8, true)));
        fields.push(Arc::new(Field::new("flag", DataType::Boolean, true)));
        fields.push(Arc::new(Field::new("i8", DataType::Int8, false)));
        fields.push(Arc::new(Field::new("i16", DataType::Int16, false)));
        fields.push(Arc::new(Field::new("i32", DataType::Int32, false)));
        fields.push(Arc::new(Field::new("i64", DataType::Int64, false)));
        fields.push(Arc::new(Field::new("u8", DataType::UInt8, false)));
        fields.push(Arc::new(Field::new("u16", DataType::UInt16, false)));
        fields.push(Arc::new(Field::new("u32", DataType::UInt32, false)));
        fields.push(Arc::new(Field::new("u64", DataType::UInt64, false)));
        fields.push(Arc::new(Field::new("f32", DataType::Float32, false)));
        fields.push(Arc::new(Field::new("f64", DataType::Float64, false)));
    }
    fields.push(Arc::new(Field::new("geometry", DataType::Binary, false)));
    Arc::new(Schema::new(fields))
}

fn bbox_fields() -> Fields {
    Fields::from(vec![
        Field::new("xmin", DataType::Float64, false),
        Field::new("ymin", DataType::Float64, false),
        Field::new("xmax", DataType::Float64, false),
        Field::new("ymax", DataType::Float64, false),
    ])
}

/// The angular degree as PROJJSON's **string** form writes it, `unit` member and leading comma
/// included so an axis with no unit at all is the empty string and nothing else moves.
const UNIT_DEGREE_STRING: &str = ",\"unit\":\"degree\"";

/// The same declaration in PROJJSON's **object** form. `conversion_factor` is transcribed from the
/// published definition of the degree and is read by nothing: the unit is taken by `name`, and this
/// engine performs no arithmetic on a conversion factor because it performs no transform.
const UNIT_DEGREE_OBJECT: &str =
    ",\"unit\":{\"type\":\"AngularUnit\",\"name\":\"degree\",\"conversion_factor\":0.017453292519943295}";

/// The linear metre, string form.
const UNIT_METRE_STRING: &str = ",\"unit\":\"metre\"";

/// The linear metre, object form — the metre being PROJJSON's base linear unit, its factor is one.
const UNIT_METRE_OBJECT: &str =
    ",\"unit\":{\"type\":\"LinearUnit\",\"name\":\"metre\",\"conversion_factor\":1}";

const ID_CRS84: &str = "{\"authority\":\"OGC\",\"code\":\"CRS84\"}";
const ID_LV95: &str = "{\"authority\":\"EPSG\",\"code\":2056}";

/// OGC:CRS84 as the corpus's own CRS84 file declares it — longitude first, both directions
/// `east`/`north`, so no format axis rule is needed to read it — with the two axes' `unit` members
/// and the `id` supplied by the caller.
///
/// Written as one function so that the fixtures which differ **only** in a unit form, or **only**
/// in an identifier, differ in exactly that and can be asserted against each other.
fn crs84(unit_x: &str, unit_y: &str, id: &str) -> String {
    format!(
        "{{\"type\":\"GeographicCRS\",\"name\":\"WGS 84 (CRS84)\",\
          \"coordinate_system\":{{\"subtype\":\"ellipsoidal\",\"axis\":[\
            {{\"name\":\"Geodetic longitude\",\"abbreviation\":\"Lon\",\"direction\":\"east\"{unit_x}}},\
            {{\"name\":\"Geodetic latitude\",\"abbreviation\":\"Lat\",\"direction\":\"north\"{unit_y}}}]}},\
          \"id\":{id}}}"
    )
}

/// EPSG:2056's own definition with its **coordinate-system** axes' units rewritten into object
/// form, and nothing else touched — in particular its `conversion.parameters` and its `base_crs`
/// axes keep their `"unit": "degree"`, which is the trap a reader must not fall into.
fn lv95_with_object_form_axis_units() -> String {
    let object_unit: serde_json::Value =
        serde_json::from_str(&format!("{{{}}}", &UNIT_METRE_OBJECT[1..])).expect("metre unit");
    let mut v: serde_json::Value = serde_json::from_str(LV95_PROJJSON).expect("lv95 projjson");
    let axes = v
        .get_mut("coordinate_system")
        .and_then(|cs| cs.get_mut("axis"))
        .and_then(serde_json::Value::as_array_mut)
        .expect("lv95 declares its coordinate system's axes");
    for axis in axes.iter_mut() {
        axis["unit"] = object_unit["unit"].clone();
    }
    v.to_string()
}

fn geo_metadata(spec: &FixtureSpec) -> String {
    let crs_fragment = match spec.crs_mode {
        CrsMode::DeclaredLv95 => format!(",\"crs\":{LV95_PROJJSON}"),
        CrsMode::AbsentKey => String::new(),
        CrsMode::DefinitionOnlyNoId => {
            // The LV95 definition with its `id` member removed, so the identifier cannot be formed.
            let v: serde_json::Value = serde_json::from_str(LV95_PROJJSON).expect("lv95 projjson");
            let mut o = v.as_object().expect("projjson object").clone();
            o.remove("id");
            format!(",\"crs\":{}", serde_json::Value::Object(o))
        }
        CrsMode::ExplicitNull => ",\"crs\":null".to_string(),
        CrsMode::NoCoordinateSystem => {
            ",\"crs\":{\"type\":\"ProjectedCRS\",\"name\":\"CH1903+ / LV95\",\
              \"id\":{\"authority\":\"EPSG\",\"code\":2056}}"
                .to_string()
        }
        CrsMode::DeclaredLatLonFirst => ",\"crs\":{\"type\":\"GeographicCRS\",\"name\":\"WGS 84\",\
              \"coordinate_system\":{\"subtype\":\"ellipsoidal\",\"axis\":[\
                {\"name\":\"Geodetic latitude\",\"abbreviation\":\"Lat\",\"direction\":\"north\",\"unit\":\"degree\"},\
                {\"name\":\"Geodetic longitude\",\"abbreviation\":\"Lon\",\"direction\":\"east\",\"unit\":\"degree\"}]},\
              \"id\":{\"authority\":\"EPSG\",\"code\":4326}}"
            .to_string(),
        CrsMode::DeclaredCrs84Degrees => {
            format!(",\"crs\":{}", crs84(UNIT_DEGREE_STRING, UNIT_DEGREE_STRING, ID_CRS84))
        }
        CrsMode::DeclaredCrs84DegreesObjectUnit => {
            format!(",\"crs\":{}", crs84(UNIT_DEGREE_OBJECT, UNIT_DEGREE_OBJECT, ID_CRS84))
        }
        CrsMode::DeclaredCrs84DegreesWithLv95Identifier => {
            format!(",\"crs\":{}", crs84(UNIT_DEGREE_STRING, UNIT_DEGREE_STRING, ID_LV95))
        }
        CrsMode::DeclaredAxisUnitsDisagree => {
            format!(",\"crs\":{}", crs84(UNIT_DEGREE_STRING, UNIT_METRE_STRING, ID_CRS84))
        }
        CrsMode::DeclaredAxisUnitAbsent => format!(",\"crs\":{}", crs84("", "", ID_CRS84)),
        CrsMode::DeclaredLv95ObjectUnit => {
            format!(",\"crs\":{}", lv95_with_object_form_axis_units())
        }
    };

    let covering = match (spec.with_covering_bbox, spec.covering_names_absent_column) {
        (false, _) => "",
        (true, false) => {
            ",\"covering\":{\"bbox\":{\"xmin\":[\"bbox\",\"xmin\"],\"ymin\":[\"bbox\",\"ymin\"],\
              \"xmax\":[\"bbox\",\"xmax\"],\"ymax\":[\"bbox\",\"ymax\"]}}"
        }
        (true, true) => {
            ",\"covering\":{\"bbox\":{\"xmin\":[\"no_such_bbox_column\",\"xmin\"],\
              \"ymin\":[\"no_such_bbox_column\",\"ymin\"],\
              \"xmax\":[\"no_such_bbox_column\",\"xmax\"],\
              \"ymax\":[\"no_such_bbox_column\",\"ymax\"]}}"
        }
    };

    let bbox = if spec.with_geo_bbox {
        let b = grid_bounds(spec);
        format!(",\"bbox\":[{},{},{},{}]", b[0], b[1], b[2], b[3])
    } else {
        String::new()
    };

    let types = match &spec.declared_types {
        DeclaredTypes::Polygon => ",\"geometry_types\":[\"Polygon\"]".to_string(),
        DeclaredTypes::Json(json) => format!(",\"geometry_types\":{json}"),
        DeclaredTypes::Absent => String::new(),
    };

    let version = &spec.geo_version;
    format!(
        "{{\"version\":\"{version}\",\"primary_column\":\"geometry\",\"columns\":{{\"geometry\":{{\
          \"encoding\":\"WKB\"{types}{crs_fragment}{covering}{bbox}}}}}}}"
    )
}

/// The rectangle every parcel of this spec is drawn inside — a true outer bound, and not the
/// tightest one (see [`FixtureSpec::with_geo_bbox`]). Each parcel is centred in its own grid cell
/// with a radius under half the cell, so the grid contains all of them.
fn grid_bounds(spec: &FixtureSpec) -> [f64; 4] {
    let (x_lo, y_lo, cell) = spec.domain.grid();
    let cols = (spec.features as f64).sqrt().ceil().max(1.0);
    let rows = (spec.features as f64 / cols).ceil().max(1.0);
    [x_lo, y_lo, x_lo + cols * cell, y_lo + rows * cell]
}

/// Progress from a running generation, as an observer rather than a log line.
///
/// **The same shape as `PublishProgress` one crate up**, deliberately: the tree gets one progress
/// idiom rather than two that a reader has to learn separately. A caller drives a UI, a heartbeat,
/// or a silence watchdog from it — ADR-010 rule 7 requires a long-running operation's silence to be
/// *detectable*, and a generation that reports nothing for 400 seconds is indistinguishable from a
/// hang.
pub trait FixtureProgress: Send + Sync {
    /// One chunk is on its way to the writer.
    ///
    /// `bytes_written` is the writer's own count, **not** a `metadata()` call: at 403 chunks a
    /// syscall per chunk would be an instrument that touches the filesystem it is measuring.
    fn chunk_written(
        &self,
        chunk_index: usize,
        features_written: usize,
        features_total: usize,
        bytes_written: u64,
    );
}

/// A no-op observer, so the generation never branches on `Option` internally.
struct SilentFixture;
impl FixtureProgress for SilentFixture {
    fn chunk_written(&self, _: usize, _: usize, _: usize, _: u64) {}
}

/// Write the fixture. Returns what was written.
///
/// Uncancellable and silent, for the hundreds of small fixtures in this workspace's tests that want
/// neither. [`write_geoparquet_cancellable`] is the same operation with the two `docs/01` principle
/// 7 properties attached; this is a wrapper over it, not a second implementation, so there is no
/// second code path to keep in step.
pub fn write_geoparquet(path: impl AsRef<Path>, spec: &FixtureSpec) -> Result<FixtureFacts> {
    write_geoparquet_cancellable(path, spec, &CancelToken::new(), None)
}

/// Write the fixture, **cancellable and progress-reporting** (`docs/01` principle 7).
///
/// ## Why an instrument gets principle 7 at all
///
/// Generating the `docs/07` 5 GB fixture takes minutes and writes gigabytes. `docs/01` principle 7
/// is not conditioned on an operation being product code, and a test-support generator that could
/// not be interrupted would leave a multi-gigabyte orphan on any Ctrl-C — which is the side effect,
/// not the interruption, that matters.
///
/// **It is not a class-3 operation and deliberately acquires no grant, approval or audit record.**
/// It writes only where its caller says, it is feature-gated test support, and routing an
/// instrument through the authorization model would be the inverse of the argument that keeps
/// `kernel/tests/publish.rs` on the unguarded path.
///
/// ## The uninterruptible window, named rather than implied
///
/// Cancellation is observed at the top of each chunk, **per row** inside the build loop, and after
/// each `write`. So the uninterruptible window is **one chunk's encode, compress and row-group
/// write** — and, separately and smaller, `ArrowWriter::close`, which writes the footer. Both are
/// bounded by [`FixtureSpec::chunk`] and [`FixtureSpec::row_group_rows`]; neither is claimed to be
/// zero.
///
/// ## On cancel the partial file is removed, and the removal outcome is reported
///
/// The same discipline `publish`'s staging directory gets (ADR-010 rule 7): a cleanup failure is
/// carried out to the caller rather than swallowed, because a 5 GB orphan nobody was told about is
/// worse than an error.
pub fn write_geoparquet_cancellable(
    path: impl AsRef<Path>,
    spec: &FixtureSpec,
    cancel: &CancelToken,
    progress: Option<&dyn FixtureProgress>,
) -> Result<FixtureFacts> {
    let path = path.as_ref();
    let silent = SilentFixture;
    let progress: &dyn FixtureProgress = progress.unwrap_or(&silent);

    match generate(path, spec, cancel, progress) {
        Ok(facts) => Ok(facts),
        Err(e) => {
            // The partial file is the side effect; removing it is the recovery policy, and its
            // outcome is reported rather than swallowed.
            if path.exists() {
                if let Err(io) = std::fs::remove_file(path) {
                    return Err(EngineError::Source(format!(
                        "fixture generation failed ({e}) and the partial file `{}` could not then \
                         be removed ({io}). Both are reported: the first is what went wrong, the \
                         second is what is still on disk",
                        path.display()
                    )));
                }
            }
            Err(e)
        }
    }
}

fn generate(
    path: &Path,
    spec: &FixtureSpec,
    cancel: &CancelToken,
    progress: &dyn FixtureProgress,
) -> Result<FixtureFacts> {
    if matches!(spec.geometry, GeometryMode::Rows(_)) && spec.with_covering_bbox {
        return Err(EngineError::Source(
            "explicit WKB rows carry no covering bbox; set `with_covering_bbox` to false".into(),
        ));
    }
    if let Some(dir) = path.parent() {
        std::fs::create_dir_all(dir).map_err(|e| EngineError::Source(format!("mkdir: {e}")))?;
    }
    let file = File::create(path).map_err(|e| EngineError::Source(format!("create: {e}")))?;

    let schema = schema(spec.with_covering_bbox, spec.identity, spec.attributes);
    // `geo` always; the license keys only when the mode asks. The engine reads a closed, declared
    // set of keys and carries their values verbatim — it parses no license text.
    let mut kv = vec![KeyValue::new("geo".to_string(), geo_metadata(spec))];
    match spec.license {
        LicenseMode::NotDeclared => {}
        LicenseMode::DeclaredBySource => {
            kv.push(KeyValue::new(
                "license".to_string(),
                "CC-BY-4.0".to_string(),
            ));
            kv.push(KeyValue::new(
                "attribution".to_string(),
                "(c) Example Cadastre".to_string(),
            ));
            kv.push(KeyValue::new(
                "redistribution".to_string(),
                "permitted".to_string(),
            ));
        }
        LicenseMode::AttributionWithoutLicenseName => {
            // No `license` key. The publisher must carry the absence rather than name it.
            kv.push(KeyValue::new(
                "attribution".to_string(),
                "(c) Example Cadastre".to_string(),
            ));
            kv.push(KeyValue::new(
                "redistribution".to_string(),
                "permitted".to_string(),
            ));
        }
        LicenseMode::ForbidsRedistribution => {
            kv.push(KeyValue::new(
                "license".to_string(),
                "internal-only".to_string(),
            ));
            kv.push(KeyValue::new(
                "redistribution".to_string(),
                "forbidden".to_string(),
            ));
        }
    }
    let builder = WriterProperties::builder()
        .set_compression(Compression::SNAPPY)
        .set_key_value_metadata(Some(kv))
        // See `FixtureSpec::row_group_rows`. Defaulted to the writer's own value, so this line
        // changes no existing fixture's bytes.
        .set_max_row_group_row_count(Some(spec.row_group_rows));
    // Not called at all under `WriterDefault`, so the writer's own behaviour — and every existing
    // fixture's bytes — is untouched.
    let props = match spec.statistics {
        StatisticsMode::WriterDefault => builder,
        StatisticsMode::Disabled => builder.set_statistics_enabled(EnabledStatistics::None),
    }
    .build();
    let mut writer = ArrowWriter::try_new(file, schema.clone(), Some(props))
        .map_err(|e| EngineError::Source(format!("parquet writer: {e}")))?;

    let mut rng = SplitMix64(spec.seed);
    let mut facts = FixtureFacts {
        min_vertices_per_feature: usize::MAX,
        extent: [
            f64::INFINITY,
            f64::INFINITY,
            f64::NEG_INFINITY,
            f64::NEG_INFINITY,
        ],
        ..Default::default()
    };

    // The feature count: the spec's own, or the number of explicit rows.
    let total = match &spec.geometry {
        GeometryMode::Polygon => spec.features,
        GeometryMode::Rows(rows) => rows.len(),
        GeometryMode::RowsWithBounds(rows) => rows.len(),
    };
    if let IdentityMode::NarrowInteger { width, values, .. } = spec.identity {
        narrow_refusal(width, values, total)?;
    }
    if let IdentityMode::NullBearing { width, values, .. } = spec.identity {
        null_bearing_refusal(width, values, total)?;
    }
    let mut written = 0usize;
    let mut chunk_index = 0usize;
    while written < total {
        // Before any building: a cancel observed here costs nothing at all.
        if cancel.is_cancelled() {
            return Err(EngineError::Cancelled);
        }
        let n = spec.chunk.min(total - written);

        let mut ids = UInt64Builder::with_capacity(n);
        let mut signed_ids = arrow::array::Int64Builder::with_capacity(n);
        let mut string_ids = arrow::array::StringBuilder::new();
        let mut narrow_ids: Vec<i64> = Vec::with_capacity(n);
        let mut null_bearing_ids: Vec<Option<i64>> = Vec::with_capacity(n);
        let mut geoms = BinaryBuilder::new();
        let mut zones = arrow::array::StringBuilder::new();
        let mut areas = Float64Builder::with_capacity(n);
        let mut f32s = arrow::array::Float32Builder::with_capacity(n);
        let mut i64s = arrow::array::Int64Builder::with_capacity(n);
        let mut flags = arrow::array::BooleanBuilder::with_capacity(n);
        let mut d32s = arrow::array::Date32Builder::with_capacity(n);
        let mut texts = arrow::array::StringBuilder::new();
        let mut fw_i8s = arrow::array::Int8Builder::with_capacity(n);
        let mut fw_i16s = arrow::array::Int16Builder::with_capacity(n);
        let mut fw_i32s = arrow::array::Int32Builder::with_capacity(n);
        let mut fw_u8s = arrow::array::UInt8Builder::with_capacity(n);
        let mut fw_u16s = arrow::array::UInt16Builder::with_capacity(n);
        let mut fw_u32s = arrow::array::UInt32Builder::with_capacity(n);
        let mut fw_u64s = arrow::array::UInt64Builder::with_capacity(n);
        let mut fw_f64s = Float64Builder::with_capacity(n);
        let (mut xmin_b, mut ymin_b, mut xmax_b, mut ymax_b) = (
            Float64Builder::with_capacity(n),
            Float64Builder::with_capacity(n),
            Float64Builder::with_capacity(n),
            Float64Builder::with_capacity(n),
        );

        for i in 0..n {
            // **Per row, not only per chunk.** One feature is ~1 µs of geometry, so an atomic load
            // here is free — and at the 5 GB class a chunk is 8 192 features, which is long enough
            // that per-chunk alone would be a visibly unresponsive window.
            if cancel.is_cancelled() {
                return Err(EngineError::Cancelled);
            }
            let id = (written + i) as u64;
            // The row's WKB and its bounds. An explicit row is written as given and describes
            // nothing about itself: its bounds are never read (no covering is written for it).
            let (wkb, [xmin, ymin, xmax, ymax]) = match &spec.geometry {
                GeometryMode::Rows(rows) => (rows[written + i].clone(), [0.0; 4]),
                GeometryMode::RowsWithBounds(rows) => rows[written + i].clone(),
                GeometryMode::Polygon => {
                    let rings = parcel(&mut rng, spec, id);

                    let (mut xmin, mut ymin, mut xmax, mut ymax) = (
                        f64::INFINITY,
                        f64::INFINITY,
                        f64::NEG_INFINITY,
                        f64::NEG_INFINITY,
                    );
                    for ring in &rings {
                        facts.rings += 1;
                        for p in ring {
                            xmin = xmin.min(p[0]);
                            ymin = ymin.min(p[1]);
                            xmax = xmax.max(p[0]);
                            ymax = ymax.max(p[1]);
                            facts.coord_bits_xor ^= p[0].to_bits().rotate_left(1) ^ p[1].to_bits();
                        }
                    }

                    let verts: usize = rings.iter().map(Vec::len).sum();
                    facts.vertices += verts;
                    facts.min_vertices_per_feature = facts.min_vertices_per_feature.min(verts);
                    facts.max_vertices_per_feature = facts.max_vertices_per_feature.max(verts);

                    facts.extent[0] = facts.extent[0].min(xmin);
                    facts.extent[1] = facts.extent[1].min(ymin);
                    facts.extent[2] = facts.extent[2].max(xmax);
                    facts.extent[3] = facts.extent[3].max(ymax);
                    (encode_polygon(&rings), [xmin, ymin, xmax, ymax])
                }
            };

            match spec.identity {
                // The value written is what makes each mode's refusal real: a duplicate is a
                // constant, a huge id is above 2^53, a negative is below zero.
                IdentityMode::DuplicateIds => ids.append_value(7),
                IdentityMode::HugeIds => ids.append_value((1u64 << 53) + id),
                IdentityMode::NegativeIds => signed_ids.append_value(-(id as i64) - 1),
                IdentityMode::StringIds => string_ids.append_value(format!("key-{id}")),
                IdentityMode::StringIdsBesideParcelKey => {
                    string_ids.append_value(format!("key-{id}"));
                    ids.append_value(id);
                }
                IdentityMode::NarrowInteger { width, values, .. } => {
                    narrow_ids.push(narrow_value(width, values, id))
                }
                IdentityMode::NullBearing { values, .. } => {
                    null_bearing_ids.push(null_bearing_value(values, id))
                }
                _ => ids.append_value(id),
            }
            if spec.attributes == AttributeMode::CategoricalZone
                || spec.attributes == AttributeMode::MultiType
            {
                // Derived from `(seed, id)` and **not** from `rng`, so the geometry above is
                // untouched by this column's existence.
                match zone_for(spec.seed, id) {
                    Some(v) => {
                        zones.append_value(v);
                        let k = ZONE_VALUES
                            .iter()
                            .position(|z| *z == v)
                            .expect("declared value");
                        facts.zone_counts[k] += 1;
                    }
                    None => {
                        zones.append_null();
                        facts.zone_nulls += 1;
                    }
                }
            }
            if spec.attributes == AttributeMode::MultiType {
                // Every column here is a pure function of `(seed, id)`, on the same construction
                // `zone_for` uses and for the same reason: none of them touch `rng`, so this
                // variant's geometry is bit-identical to `AttributeMode::None`'s.
                areas.append_value(area_for(spec.seed, id));
                f32s.append_value(f32_for(spec.seed, id));
                i64s.append_value(i64_for(spec.seed, id));
                flags.append_value(flag_for(spec.seed, id));
                d32s.append_value(date32_for(spec.seed, id));
                texts.append_value(text_for(spec.seed, id));
            }
            if spec.attributes == AttributeMode::FilterWitness {
                // Every value here is `[id % len]` of its own declared list (section 3) -- a pure
                // function of `id` alone, no `(seed, id)` hash.
                match filter_witness_varchar(id) {
                    Some(v) => zones.append_value(v),
                    None => zones.append_null(),
                }
                match filter_witness_flag(id) {
                    Some(v) => flags.append_value(v),
                    None => flags.append_null(),
                }
                fw_i8s.append_value(filter_witness_i8(id));
                fw_i16s.append_value(filter_witness_i16(id));
                fw_i32s.append_value(filter_witness_i32(id));
                i64s.append_value(filter_witness_i64(id));
                fw_u8s.append_value(filter_witness_u8(id));
                fw_u16s.append_value(filter_witness_u16(id));
                fw_u32s.append_value(filter_witness_u32(id));
                fw_u64s.append_value(filter_witness_u64(id));
                f32s.append_value(filter_witness_f32(id));
                fw_f64s.append_value(filter_witness_f64(id));
            }
            geoms.append_value(wkb);
            xmin_b.append_value(xmin);
            ymin_b.append_value(ymin);
            xmax_b.append_value(xmax);
            ymax_b.append_value(ymax);
        }

        let mut cols: Vec<ArrayRef> = vec![match spec.identity {
            IdentityMode::NegativeIds => Arc::new(signed_ids.finish()) as ArrayRef,
            IdentityMode::StringIds | IdentityMode::StringIdsBesideParcelKey => {
                Arc::new(string_ids.finish()) as ArrayRef
            }
            IdentityMode::NarrowInteger { width, .. } => narrow_array(width, &narrow_ids)?,
            IdentityMode::NullBearing { width, .. } => {
                null_bearing_array(width, &null_bearing_ids)?
            }
            _ => Arc::new(ids.finish()) as ArrayRef,
        }];
        if spec.identity == IdentityMode::StringIdsBesideParcelKey {
            cols.push(Arc::new(ids.finish()) as ArrayRef);
        }
        if spec.with_covering_bbox {
            let bbox = StructArray::new(
                bbox_fields(),
                vec![
                    Arc::new(xmin_b.finish()) as ArrayRef,
                    Arc::new(ymin_b.finish()),
                    Arc::new(xmax_b.finish()),
                    Arc::new(ymax_b.finish()),
                ],
                None,
            );
            cols.push(Arc::new(bbox));
        }
        if spec.attributes == AttributeMode::CategoricalZone
            || spec.attributes == AttributeMode::MultiType
        {
            cols.push(Arc::new(zones.finish()) as ArrayRef);
        }
        if spec.attributes == AttributeMode::MultiType {
            cols.push(Arc::new(areas.finish()) as ArrayRef);
            cols.push(Arc::new(f32s.finish()) as ArrayRef);
            cols.push(Arc::new(i64s.finish()) as ArrayRef);
            cols.push(Arc::new(flags.finish()) as ArrayRef);
            cols.push(Arc::new(d32s.finish()) as ArrayRef);
            cols.push(Arc::new(texts.finish()) as ArrayRef);
        }
        if spec.attributes == AttributeMode::FilterWitness {
            cols.push(Arc::new(zones.finish()) as ArrayRef);
            cols.push(Arc::new(flags.finish()) as ArrayRef);
            cols.push(Arc::new(fw_i8s.finish()) as ArrayRef);
            cols.push(Arc::new(fw_i16s.finish()) as ArrayRef);
            cols.push(Arc::new(fw_i32s.finish()) as ArrayRef);
            cols.push(Arc::new(i64s.finish()) as ArrayRef);
            cols.push(Arc::new(fw_u8s.finish()) as ArrayRef);
            cols.push(Arc::new(fw_u16s.finish()) as ArrayRef);
            cols.push(Arc::new(fw_u32s.finish()) as ArrayRef);
            cols.push(Arc::new(fw_u64s.finish()) as ArrayRef);
            cols.push(Arc::new(f32s.finish()) as ArrayRef);
            cols.push(Arc::new(fw_f64s.finish()) as ArrayRef);
        }
        cols.push(Arc::new(geoms.finish()));

        let batch = RecordBatch::try_new(schema.clone(), cols)
            .map_err(|e| EngineError::Arrow(format!("fixture batch: {e}")))?;
        writer
            .write(&batch)
            .map_err(|e| EngineError::Source(format!("parquet write: {e}")))?;

        written += n;
        facts.features += n;
        // The writer's own count, not a `metadata()` syscall — an instrument that stat'ed the file
        // once per chunk would be touching the filesystem it is measuring.
        progress.chunk_written(chunk_index, written, total, writer.bytes_written() as u64);
        chunk_index += 1;

        // Observed on both sides of the write, which is what makes the uninterruptible window "one
        // chunk" rather than "however long the rest of the file takes".
        if cancel.is_cancelled() {
            return Err(EngineError::Cancelled);
        }
    }

    // **Unconditional, before `close`.** A cancel arriving during the final chunk must not produce
    // a complete, valid, closed file that the caller then caches as a successful generation — the
    // degenerate case where an interrupted build returns `Ok`. `close` itself is the second, smaller
    // uninterruptible window: it writes the footer.
    if cancel.is_cancelled() {
        return Err(EngineError::Cancelled);
    }
    writer
        .close()
        .map_err(|e| EngineError::Source(format!("parquet close: {e}")))?;
    facts.bytes = std::fs::metadata(path).map(|m| m.len()).unwrap_or(0);
    Ok(facts)
}

/// One irregular parcel: a jittered convex-ish ring, occasionally with an interior ring.
///
/// Parcels tile a grid so a viewport filter selects a predictable subset, but no two have the same
/// vertex count and none is axis-aligned — the fixed-width, structurally-regular payload is the
/// thing this fixture exists to stop using.
fn parcel(rng: &mut SplitMix64, spec: &FixtureSpec, id: u64) -> Vec<Vec<[f64; 2]>> {
    let cols = (spec.features as f64).sqrt().ceil() as u64;
    let (gx, gy) = (id % cols, id / cols);
    // The metre domain's grid is the one every earlier fixture used, restated by
    // `CoordinateDomain::grid` rather than duplicated, so a spec that does not name a domain draws
    // exactly the parcels it always drew.
    let (x_lo, y_lo, cell) = spec.domain.grid();
    let cx = x_lo + gx as f64 * cell + cell / 2.0;
    let cy = y_lo + gy as f64 * cell + cell / 2.0;

    // Vertex count varies per feature: half the average to 1.5x it, minimum 4 (closed triangle).
    let spread = (spec.avg_vertices / 2).max(2);
    let n = (spec.avg_vertices.saturating_sub(spread) + (rng.next() as usize % (2 * spread + 1)))
        .max(4);

    let outer = ring(rng, cx, cy, cell * 0.42, n);
    if spec.hole_every > 0 && id.is_multiple_of(spec.hole_every as u64) {
        let inner = ring(rng, cx, cy, cell * 0.12, (n / 3).max(4));
        // Interior rings wind the other way in most real data; reversed here for the same reason.
        let mut inner: Vec<[f64; 2]> = inner.into_iter().rev().collect();
        let first = inner[0];
        let last = *inner.last().unwrap();
        if first != last {
            inner.push(first);
        }
        vec![outer, inner]
    } else {
        vec![outer]
    }
}

/// Little-endian ISO WKB for a MultiPolygon: type 6, then each part as a complete WKB polygon with
/// its own byte-order byte and type 3 (MP-1 preregistration §2, E9; test support, like
/// [`crate::wkb::encode_polygon`]). A test that needs a hostile row builds its bytes by hand.
pub fn encode_multipolygon(parts: &[Vec<Vec<[f64; 2]>>]) -> Vec<u8> {
    let mut out = vec![1u8];
    out.extend_from_slice(&6u32.to_le_bytes());
    out.extend_from_slice(&(parts.len() as u32).to_le_bytes());
    for part in parts {
        out.extend_from_slice(&encode_polygon(part));
    }
    out
}

/// Little-endian ISO WKB for a Point: type 1, then x and y (points-cut preregistration §2, E-P9;
/// test support, like [`crate::wkb::encode_polygon`]). A test that needs a hostile row builds its
/// bytes by hand.
pub fn encode_point(x: f64, y: f64) -> Vec<u8> {
    let mut out = vec![1u8];
    out.extend_from_slice(&1u32.to_le_bytes());
    out.extend_from_slice(&x.to_le_bytes());
    out.extend_from_slice(&y.to_le_bytes());
    out
}

/// §3's fixture P-1 as positions: six points laid out from `origin` in steps of `unit`, each with a
/// fraction in its low bits that an `f32` narrowing or a swapped axis changes, and no two alike.
pub fn point_p1(origin: [f64; 2], unit: f64) -> Vec<[f64; 2]> {
    let [ox, oy] = origin;
    (0..6u32)
        .map(|k| {
            let (i, j) = (f64::from(k % 3), f64::from(k / 3));
            let frac = f64::from(k + 1) * 0.123_456_789;
            [ox + i * unit + frac, oy + j * unit + 1.0 - frac]
        })
        .collect()
}

/// [`point_p1`] as WKB rows, each a type-1 Point.
pub fn point_p1_rows(origin: [f64; 2], unit: f64) -> Vec<Vec<u8>> {
    point_p1(origin, unit)
        .iter()
        .map(|p| encode_point(p[0], p[1]))
        .collect()
}

/// [`point_p1`] as WKB rows with the covering each declares, a point's own bounds, for
/// [`GeometryMode::RowsWithBounds`].
pub fn point_p1_rows_with_bounds(origin: [f64; 2], unit: f64) -> Vec<(Vec<u8>, [f64; 4])> {
    point_p1(origin, unit)
        .iter()
        .map(|p| (encode_point(p[0], p[1]), [p[0], p[1], p[0], p[1]]))
        .collect()
}

/// Little-endian ISO WKB for a LineString: type 2, a position count, then the positions (lines-cut
/// preregistration §2, E-L9; test support, like [`crate::wkb::encode_polygon`]). A test that needs a
/// hostile row builds its bytes by hand.
pub fn encode_linestring(positions: &[[f64; 2]]) -> Vec<u8> {
    let mut out = vec![1u8];
    out.extend_from_slice(&2u32.to_le_bytes());
    out.extend_from_slice(&(positions.len() as u32).to_le_bytes());
    for p in positions {
        out.extend_from_slice(&p[0].to_le_bytes());
        out.extend_from_slice(&p[1].to_le_bytes());
    }
    out
}

/// Little-endian ISO WKB for a MultiLineString: type 5, then each part as a complete WKB linestring
/// with its own byte-order byte and type 2 (lines-cut preregistration §2, E-L9; test support).
pub fn encode_multilinestring(parts: &[Vec<[f64; 2]>]) -> Vec<u8> {
    let mut out = vec![1u8];
    out.extend_from_slice(&5u32.to_le_bytes());
    out.extend_from_slice(&(parts.len() as u32).to_le_bytes());
    for part in parts {
        out.extend_from_slice(&encode_linestring(part));
    }
    out
}

/// Positions on a lattice, laid out from `origin` in steps of `unit`. Each carries a fraction in its
/// low bits, from a counter running across the whole fixture, so that an `f32` narrowing or a
/// swapped axis changes it and no two positions are alike.
fn lattice_positions(
    lattice: &[(i32, i32)],
    first: u32,
    origin: [f64; 2],
    unit: f64,
) -> Vec<[f64; 2]> {
    let [ox, oy] = origin;
    lattice
        .iter()
        .zip(first..)
        .map(|(&(i, j), k)| {
            let frac = f64::from(k + 1) * 0.123_456_789;
            [
                ox + f64::from(i) * unit + frac,
                oy + f64::from(j) * unit + 1.0 - frac,
            ]
        })
        .collect()
}

/// A covering box `[xmin, ymin, xmax, ymax]` over every position given.
fn bounds_of<'a>(positions: impl Iterator<Item = &'a [f64; 2]>) -> [f64; 4] {
    let mut b = [
        f64::INFINITY,
        f64::INFINITY,
        f64::NEG_INFINITY,
        f64::NEG_INFINITY,
    ];
    for p in positions {
        b = [
            b[0].min(p[0]),
            b[1].min(p[1]),
            b[2].max(p[0]),
            b[3].max(p[1]),
        ];
    }
    b
}

/// §3's fixture L-1 as positions, one `Vec` per row: five LineStrings of 2, 3, 5, 2 and 4
/// positions, laid out from `origin` in steps of `unit`. Rows 1 and 3 cross, inside both. Each
/// position carries a fraction in its low bits that an `f32` narrowing or a swapped axis changes.
pub fn line_l1(origin: [f64; 2], unit: f64) -> Vec<Vec<[f64; 2]>> {
    const LATTICE: [&[(i32, i32)]; 5] = [
        &[(0, 0), (6, 0)],
        &[(0, 3), (4, 5), (8, 3)],
        &[(10, 0), (12, 3), (14, 0), (16, 3), (18, 0)],
        &[(1, 7), (7, 1)],
        &[(10, 6), (12, 8), (14, 6), (16, 8)],
    ];
    let mut first = 0u32;
    LATTICE
        .iter()
        .map(|row| {
            let positions = lattice_positions(row, first, origin, unit);
            first += row.len() as u32;
            positions
        })
        .collect()
}

/// [`line_l1`] as WKB rows, each a type-2 LineString.
pub fn line_l1_rows(origin: [f64; 2], unit: f64) -> Vec<Vec<u8>> {
    line_l1(origin, unit)
        .iter()
        .map(|row| encode_linestring(row))
        .collect()
}

/// [`line_l1`] as WKB rows with the covering each declares, the bounds of its own positions, for
/// [`GeometryMode::RowsWithBounds`].
pub fn line_l1_rows_with_bounds(origin: [f64; 2], unit: f64) -> Vec<(Vec<u8>, [f64; 4])> {
    line_l1(origin, unit)
        .iter()
        .map(|row| (encode_linestring(row), bounds_of(row.iter())))
        .collect()
}

/// §3's fixture ML-1 as structured geometry (row, then part, then `[x, y]`), laid out from `origin`
/// in steps of `unit`: three MultiLineString rows of 2, 1 and 3 parts, so that the part ordinals
/// 0..=5 differ from the row indices 0..=2 from the second row on, which is what a pick or a
/// one-row-per-part defect has to get wrong to be seen. The parts hold 2, 3, 2, 2, 2 and 4
/// positions.
pub fn multilinestring_ml1(origin: [f64; 2], unit: f64) -> Vec<Vec<Vec<[f64; 2]>>> {
    const LATTICE: [&[&[(i32, i32)]]; 3] = [
        &[&[(0, 0), (5, 0)], &[(0, 2), (3, 4), (6, 2)]],
        &[&[(8, 0), (8, 6)]],
        &[
            &[(10, 0), (12, 2)],
            &[(10, 3), (13, 3)],
            &[(10, 6), (11, 8), (13, 8), (14, 6)],
        ],
    ];
    let mut first = 0u32;
    LATTICE
        .iter()
        .map(|row| {
            row.iter()
                .map(|part| {
                    let positions = lattice_positions(part, first, origin, unit);
                    first += part.len() as u32;
                    positions
                })
                .collect()
        })
        .collect()
}

/// [`multilinestring_ml1`] as WKB rows, each a type-5 MultiLineString.
pub fn multilinestring_ml1_rows(origin: [f64; 2], unit: f64) -> Vec<Vec<u8>> {
    multilinestring_ml1(origin, unit)
        .iter()
        .map(|parts| encode_multilinestring(parts))
        .collect()
}

/// [`multilinestring_ml1`] as WKB rows with the covering each declares, the bounds of all of its
/// parts, for [`GeometryMode::RowsWithBounds`].
pub fn multilinestring_ml1_rows_with_bounds(
    origin: [f64; 2],
    unit: f64,
) -> Vec<(Vec<u8>, [f64; 4])> {
    multilinestring_ml1(origin, unit)
        .iter()
        .map(|parts| {
            (
                encode_multilinestring(parts),
                bounds_of(parts.iter().flatten()),
            )
        })
        .collect()
}

/// A closed square ring of side `s` with its lower-left corner at `(x, y)`.
fn square_ring(x: f64, y: f64, s: f64) -> Vec<[f64; 2]> {
    vec![[x, y], [x + s, y], [x + s, y + s], [x, y + s], [x, y]]
}

/// §3's fixture F-1 as structured geometry (row, then part, then ring, then `[x, y]`), laid out from
/// `origin` in steps of `unit`: three MultiPolygon rows, the first of three parts whose second has a
/// hole, the second of one part, the third of two. The part ordinals 0..=5 therefore differ from the
/// row indices 0..=2 from the second row on, which is what a pick or a one-row-per-part defect has
/// to get wrong to be seen. Row 0 holds 20 vertices.
pub fn multipolygon_f1(origin: [f64; 2], unit: f64) -> Vec<Vec<Vec<Vec<[f64; 2]>>>> {
    let [ox, oy] = origin;
    let sq = |x: f64, y: f64, s: f64| square_ring(ox + x * unit, oy + y * unit, s * unit);
    vec![
        vec![
            vec![sq(0.0, 0.0, 2.0)],
            vec![sq(4.0, 0.0, 4.0), sq(5.0, 1.0, 2.0)],
            vec![sq(10.0, 0.0, 2.0)],
        ],
        vec![vec![sq(0.0, 10.0, 3.0)]],
        vec![vec![sq(6.0, 10.0, 2.0)], vec![sq(10.0, 10.0, 2.0)]],
    ]
}

/// [`multipolygon_f1`] as WKB rows, each a type-6 MultiPolygon.
pub fn multipolygon_f1_rows(origin: [f64; 2], unit: f64) -> Vec<Vec<u8>> {
    multipolygon_f1(origin, unit)
        .iter()
        .map(|parts| encode_multipolygon(parts))
        .collect()
}

fn ring(rng: &mut SplitMix64, cx: f64, cy: f64, r: f64, n: usize) -> Vec<[f64; 2]> {
    let n = n.max(4) - 1; // the closing repeat is added below
    let mut pts = Vec::with_capacity(n + 1);
    for i in 0..n {
        let a = (i as f64 / n as f64) * std::f64::consts::TAU;
        let jitter = rng.range(0.55, 1.0);
        // Coordinates keep their full f64 significance at LV95 magnitudes (~2.6e6): the sub-metre
        // detail is the part ADR-010 rule 3 exists to protect on the way to the GPU.
        pts.push([cx + r * jitter * a.cos(), cy + r * jitter * a.sin()]);
    }
    pts.push(pts[0]);
    pts
}

// -------------------------------------------------------------------------------------------
// §10 Amendment 12 (wave-2 A2-1) -- hostile-name fixtures, the P0 writer's own shape
// (`state/drafts/a2-1-p0/probe.rs.txt` and `covering-probe.rs.txt`), promoted here as the shared
// writer for the ordinary case: an `id`/geometry/attribute file (`write_hostile_names`), a hostile
// geometry name (`write_hostile_geometry_name`), or a declared covering (`write_hostile_covering`).
// This is not every test's only writer: `engine/tests/b1_projection_hostile_names.rs` keeps its own
// local `write`, unchanged since c37b427, and
// `engine/tests/b1_projection_hostile_covering.rs` adds a local
// `write_format_default_covering` for a shape these functions do not cover (the format
// default: no `crs` key, degrees, no geo `bbox` member).
// -------------------------------------------------------------------------------------------

/// One attribute column for [`write_hostile_names`]: its exact name (never sanitized) and whether
/// it is `Int64` (else `Utf8`). Values are a pure function of the column's position and the row, so
/// a column read from the wrong source is distinguishable by value -- [`hostile_value`].
#[derive(Clone, Copy)]
pub struct HostileColumn {
    pub name: &'static str,
    pub int: bool,
}

/// The value [`write_hostile_names`] wrote at column position `k`, row `i` -- a `Utf8` column's
/// value; an `Int64` column's is `k as i64 * 100 + i as i64`.
pub fn hostile_value(k: usize, i: u64) -> String {
    format!("col{k}-row{i}")
}

/// Write a minimal GeoParquet file whose identity and attribute column names are exactly the
/// caller's own strings, never sanitized -- the P0 probe's writer (`state/drafts/a2-1-p0/probe.rs.txt`).
/// `id_name` names the `UInt64`, non-null identity-shaped column; the geometry column is always
/// named `geometry`. Ten features, LV95 (EPSG:2056), `Polygon` only.
pub fn write_hostile_names(path: &Path, id_name: &str, cols: &[HostileColumn]) {
    let mut fields = vec![
        Field::new(id_name, DataType::UInt64, false),
        Field::new("geometry", DataType::Binary, false),
    ];
    for c in cols {
        fields.push(Field::new(
            c.name,
            if c.int {
                DataType::Int64
            } else {
                DataType::Utf8
            },
            true,
        ));
    }
    let schema = Arc::new(Schema::new(fields));
    write_hostile_batch(path, schema, cols, "geometry");
}

/// As [`write_hostile_names`], but with a hostile **geometry** column name (the P0 probe's c16/c17
/// shape). `geometry_name` may itself carry U+0000; `geo.primary_column` declares exactly that name.
pub fn write_hostile_geometry_name(path: &Path, geometry_name: &str, cols: &[HostileColumn]) {
    let mut fields = vec![
        Field::new("id", DataType::UInt64, false),
        Field::new(geometry_name, DataType::Binary, false),
    ];
    for c in cols {
        fields.push(Field::new(
            c.name,
            if c.int {
                DataType::Int64
            } else {
                DataType::Utf8
            },
            true,
        ));
    }
    let schema = Arc::new(Schema::new(fields));
    write_hostile_batch(path, schema, cols, geometry_name);
}

/// Shared batch assembly and write for [`write_hostile_names`] and [`write_hostile_geometry_name`]:
/// `id` (position 0, `UInt64`), a geometry column named `geometry_name` (position 1, `Binary`),
/// then `cols` in declared order.
fn write_hostile_batch(
    path: &Path,
    schema: arrow::datatypes::SchemaRef,
    cols: &[HostileColumn],
    geometry_name: &str,
) {
    const FEATURES: u64 = 10;
    let mut ids = UInt64Builder::new();
    let mut geoms = BinaryBuilder::new();
    for i in 0..FEATURES {
        ids.append_value(i);
        let e = 2_600_000.0 + i as f64;
        let n = 1_200_000.0 + i as f64;
        geoms.append_value(encode_polygon(&[vec![
            [e, n],
            [e + 1.0, n],
            [e + 1.0, n + 1.0],
            [e, n],
        ]]));
    }
    let mut arrays: Vec<ArrayRef> = vec![Arc::new(ids.finish()), Arc::new(geoms.finish())];
    for (k, c) in cols.iter().enumerate() {
        if c.int {
            let mut b = Int64Builder::new();
            for i in 0..FEATURES {
                b.append_value(k as i64 * 100 + i as i64);
            }
            arrays.push(Arc::new(b.finish()));
        } else {
            let mut b = StringBuilder::new();
            for i in 0..FEATURES {
                b.append_value(hostile_value(k, i));
            }
            arrays.push(Arc::new(b.finish()));
        }
    }
    let batch = RecordBatch::try_new(schema.clone(), arrays).unwrap();

    let j = |s: &str| serde_json::to_string(s).unwrap();
    let geo = format!(
        "{{\"version\":\"1.1.0\",\"primary_column\":{},\"columns\":{{{}:{{\
          \"encoding\":\"WKB\",\"geometry_types\":[\"Polygon\"],\"crs\":{}}}}}}}",
        j(geometry_name),
        j(geometry_name),
        LV95_PROJJSON
    );
    let props = WriterProperties::builder()
        .set_key_value_metadata(Some(vec![KeyValue::new("geo".to_string(), geo)]))
        .build();
    let f = File::create(path).unwrap();
    let mut w = ArrowWriter::try_new(f, schema, Some(props)).unwrap();
    w.write(&batch).unwrap();
    w.close().unwrap();
}

/// Write a GeoParquet file with one Polygon feature per value of `zones`: `id` (`UInt64`, from 0),
/// `geometry` (WKB, a unit square in LV95) and `zone` (`Utf8`, the given text as it is). The
/// redaction scan's tests publish a source whose styled column holds a path. GeoParquet metadata
/// as in [`write_hostile_names`].
pub fn write_zone_texts(path: &Path, zones: &[&str]) {
    let (mut ids, mut geoms, mut texts) = (
        UInt64Builder::new(),
        BinaryBuilder::new(),
        StringBuilder::new(),
    );
    for (i, zone) in zones.iter().enumerate() {
        let (e, n) = (2_600_000.0 + 2.0 * i as f64, 1_200_000.0);
        ids.append_value(i as u64);
        geoms.append_value(encode_polygon(&[vec![
            [e, n],
            [e + 1.0, n],
            [e + 1.0, n + 1.0],
            [e, n + 1.0],
            [e, n],
        ]]));
        texts.append_value(zone);
    }
    let schema = Arc::new(Schema::new(vec![
        Field::new("id", DataType::UInt64, false),
        Field::new("geometry", DataType::Binary, false),
        Field::new("zone", DataType::Utf8, false),
    ]));
    let columns: Vec<ArrayRef> = vec![
        Arc::new(ids.finish()),
        Arc::new(geoms.finish()),
        Arc::new(texts.finish()),
    ];
    let batch = RecordBatch::try_new(schema.clone(), columns).unwrap();
    let geo = format!(
        "{{\"version\":\"1.1.0\",\"primary_column\":\"geometry\",\"columns\":{{\"geometry\":{{\
          \"encoding\":\"WKB\",\"geometry_types\":[\"Polygon\"],\"crs\":{LV95_PROJJSON}}}}}}}"
    );
    let props = WriterProperties::builder()
        .set_key_value_metadata(Some(vec![KeyValue::new("geo".to_string(), geo)]))
        .build();
    let mut w = ArrowWriter::try_new(File::create(path).unwrap(), schema, Some(props)).unwrap();
    w.write(&batch).unwrap();
    w.close().unwrap();
}

/// Write the seam file of `THE-FILES-OWN-NAME-BESIDE-THE-SHOWN-ONE-FULL-PREREGISTRATION.md` §3, ten
/// features: `id`, `geometry`, `name`, `name`, `name_1` and a column with an empty name (all `Utf8`),
/// `cell` and `CELL` (`Int64`), `s` (a struct of `f`, `f`) and `S` (a struct of `f`), in that order.
/// A text value is [`hostile_value`] of the column's place among the columns after `geometry`; an
/// `Int64` value is `k * 100 + i`. GeoParquet metadata as in [`write_hostile_names`]. Its callers are
/// the kernel's `name_in_file_skp.rs` and `manual_walkthrough_fixtures.rs`, which cannot write a
/// struct column themselves (`parquet` is no dependency of the kernel).
pub fn write_names_seam_file(path: &Path) {
    const FEATURES: u64 = 10;
    let child = |n: &str| Field::new(n, DataType::Int64, false);
    let struct_of = |children: &[&str]| -> (DataType, ArrayRef) {
        let fields: Fields = children.iter().map(|c| child(c)).collect();
        let arrays: Vec<ArrayRef> = children
            .iter()
            .enumerate()
            .map(|(j, _)| {
                let mut b = Int64Builder::new();
                for i in 0..FEATURES {
                    b.append_value(j as i64 * 100 + i as i64);
                }
                Arc::new(b.finish()) as ArrayRef
            })
            .collect();
        (
            DataType::Struct(fields.clone()),
            Arc::new(StructArray::new(fields, arrays, None)),
        )
    };
    let (mut ids, mut geoms) = (UInt64Builder::new(), BinaryBuilder::new());
    for i in 0..FEATURES {
        ids.append_value(i);
        let (e, n) = (2_600_000.0 + i as f64, 1_200_000.0 + i as f64);
        geoms.append_value(encode_polygon(&[vec![
            [e, n],
            [e + 1.0, n],
            [e + 1.0, n + 1.0],
            [e, n],
        ]]));
    }
    let mut fields = vec![
        Field::new("id", DataType::UInt64, false),
        Field::new("geometry", DataType::Binary, false),
    ];
    let mut arrays: Vec<ArrayRef> = vec![Arc::new(ids.finish()), Arc::new(geoms.finish())];
    let named: [(&str, bool); 6] = [
        ("name", false),
        ("name", false),
        ("name_1", false),
        ("", false),
        ("cell", true),
        ("CELL", true),
    ];
    for (k, (name, int)) in named.iter().enumerate() {
        if *int {
            let mut b = Int64Builder::new();
            for i in 0..FEATURES {
                b.append_value(k as i64 * 100 + i as i64);
            }
            fields.push(Field::new(*name, DataType::Int64, true));
            arrays.push(Arc::new(b.finish()));
        } else {
            let mut b = StringBuilder::new();
            for i in 0..FEATURES {
                b.append_value(hostile_value(k, i));
            }
            fields.push(Field::new(*name, DataType::Utf8, true));
            arrays.push(Arc::new(b.finish()));
        }
    }
    for (name, children) in [("s", &["f", "f"][..]), ("S", &["f"][..])] {
        let (data_type, array) = struct_of(children);
        fields.push(Field::new(name, data_type, true));
        arrays.push(array);
    }
    let schema = Arc::new(Schema::new(fields));
    let batch = RecordBatch::try_new(schema.clone(), arrays).unwrap();
    let geo = format!(
        "{{\"version\":\"1.1.0\",\"primary_column\":\"geometry\",\"columns\":{{\"geometry\":{{\
          \"encoding\":\"WKB\",\"geometry_types\":[\"Polygon\"],\"crs\":{LV95_PROJJSON}}}}}}}"
    );
    let props = WriterProperties::builder()
        .set_key_value_metadata(Some(vec![KeyValue::new("geo".to_string(), geo)]))
        .build();
    let mut w = ArrowWriter::try_new(File::create(path).unwrap(), schema, Some(props)).unwrap();
    w.write(&batch).unwrap();
    w.close().unwrap();
}

/// Write a GeoParquet file declaring a covering `bbox` struct column under `struct_name`, with
/// child names `children` (`[xmin, ymin, xmax, ymax]`) and a declared covering path of
/// `(declared_struct_name, declared_children)` -- the P0 covering probe's own writer
/// (`state/drafts/a2-1-p0/covering-probe.rs.txt`), promoted here so a declared path that differs
/// from the written struct's own name/children (or that carries U+0000 in either) is constructible
/// without a second parquet writer.
pub fn write_hostile_covering(
    path: &Path,
    struct_name: &str,
    children: [&str; 4],
    declared: (&str, [&str; 4]),
) {
    const FEATURES: u64 = 10;
    let mut ids = UInt64Builder::new();
    let mut geoms = BinaryBuilder::new();
    let (mut x0, mut y0, mut x1, mut y1) = (vec![], vec![], vec![], vec![]);
    for i in 0..FEATURES {
        ids.append_value(i);
        let e = 2_600_000.0 + i as f64;
        let n = 1_200_000.0 + i as f64;
        geoms.append_value(encode_polygon(&[vec![
            [e, n],
            [e + 1.0, n],
            [e + 1.0, n + 1.0],
            [e, n],
        ]]));
        x0.push(e);
        y0.push(n);
        x1.push(e + 1.0);
        y1.push(n + 1.0);
    }
    let child_fields: Vec<Field> = children
        .iter()
        .map(|c| Field::new(*c, DataType::Float64, false))
        .collect();
    let arrays: Vec<ArrayRef> = vec![
        Arc::new(Float64Array::from(x0)),
        Arc::new(Float64Array::from(y0)),
        Arc::new(Float64Array::from(x1)),
        Arc::new(Float64Array::from(y1)),
    ];
    let st = StructArray::new(Fields::from(child_fields.clone()), arrays, None);
    let schema = Arc::new(Schema::new(vec![
        Field::new("id", DataType::UInt64, false),
        Field::new("geometry", DataType::Binary, false),
        Field::new(
            struct_name,
            DataType::Struct(Fields::from(child_fields)),
            false,
        ),
    ]));
    let batch = RecordBatch::try_new(
        schema.clone(),
        vec![
            Arc::new(ids.finish()),
            Arc::new(geoms.finish()),
            Arc::new(st),
        ],
    )
    .unwrap();
    let j = |s: &str| serde_json::to_string(s).unwrap();
    let (ds, dc) = declared;
    let covering = format!(
        "{{\"bbox\":{{\"xmin\":[{},{}],\"ymin\":[{},{}],\"xmax\":[{},{}],\"ymax\":[{},{}]}}}}",
        j(ds),
        j(dc[0]),
        j(ds),
        j(dc[1]),
        j(ds),
        j(dc[2]),
        j(ds),
        j(dc[3])
    );
    let geo = format!(
        "{{\"version\":\"1.1.0\",\"primary_column\":\"geometry\",\"columns\":{{\"geometry\":{{\
          \"encoding\":\"WKB\",\"geometry_types\":[\"Polygon\"],\"covering\":{covering},\"crs\":{}}}}}}}",
        LV95_PROJJSON
    );
    let props = WriterProperties::builder()
        .set_key_value_metadata(Some(vec![KeyValue::new("geo".to_string(), geo)]))
        .build();
    let f = File::create(path).unwrap();
    let mut w = ArrowWriter::try_new(f, schema, Some(props)).unwrap();
    w.write(&batch).unwrap();
    w.close().unwrap();
}

// Wide-decimal fixtures (the wide-decimal form's section 2.6): five rows, `id` 1 to 5, a polygon, `k` = `id`, and a decimal `d`.
use arrow::array::{
    new_null_array, BinaryArray, Decimal128Array, Decimal256Array, Int64Array, StringArray,
    UInt64Array,
};
use arrow::datatypes::i256;
use parquet::data_type::{
    ByteArray, ByteArrayType, FixedLenByteArray, FixedLenByteArrayType, Int64Type,
};
use serde_json::{json, Value};

/// The form's section 4 fixtures `write_wide_decimal` writes: D38 to D76, DS and DI (`Plain`), W (`WithZone`), DG, DM (`AllTypes`), and the four covering files
/// (a covering of decimal(39) leaves, `CoveringStruct` being DC-N: a struct `bbox`, no crs key, integer degrees; DC-T; DC-A with `ymin` absent; DC-L declaring LV95).
#[derive(Clone, Copy, PartialEq, PartialOrd)]
pub enum WideDecimalShape {
    Plain,
    WithZone,
    GeometryNamedD,
    AllTypes,
    CoveringStruct,
    CoveringTopLevel,
    CoveringAbsentPath,
    CoveringStructLv95,
}

/// Rows 1 to 5 of `d`: a pair a double cannot tell apart, 1, -500 and a null (at a nonzero scale: 1 and -500 in its units).
fn wide_decimal_values(scale: i8) -> Vec<Option<i128>> {
    let unit = 10i128.pow(scale as u32);
    let (a, b) = if scale == 0 {
        (1 << 53, (1 << 53) + 1)
    } else {
        (unit, -500 * unit)
    };
    vec![Some(a), Some(b), Some(unit), Some(-500 * unit), None]
}

fn decimal_array(precision: u8, scale: i8, v: Vec<Option<i128>>) -> ArrayRef {
    if precision <= 38 {
        let t = DataType::Decimal128(precision, scale);
        Arc::new(Decimal128Array::from(v).with_data_type(t))
    } else {
        let t = DataType::Decimal256(precision, scale);
        let w: Vec<_> = v.into_iter().map(|x| x.map(i256::from_i128)).collect();
        Arc::new(Decimal256Array::from(w).with_data_type(t))
    }
}

/// The rows' boxes `[xmin, ymin, xmax, ymax]`: LV95 squares, or boxes in integer degrees.
fn wide_decimal_boxes(lv95: bool) -> Vec<[f64; 4]> {
    let (at, size) = if lv95 {
        ([2.6e6, 1.2e6], 500.0)
    } else {
        ([5.0, 44.0], 2.0)
    };
    let step = if lv95 { 1e3 } else { 1.0 };
    (1..=5)
        .map(|i| [at[0] + step * i as f64, at[1] + step * i as f64])
        .map(|[x, y]| [x, y, x + size, y + size])
        .collect()
}

fn wide_decimal_polygon(b: &[f64; 4]) -> Vec<u8> {
    let [x0, y0, x1, y1] = *b;
    encode_polygon(&[vec![[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]])
}

/// The writer properties holding the `geo` key: each of `columns` is a polygon column, with the CRS when `lv95` and the covering paths when given.
fn wide_decimal_props(
    primary: &str,
    columns: &[&str],
    lv95: bool,
    covering: Option<Value>,
) -> WriterProperties {
    let mut entry = json!({"encoding": "WKB", "geometry_types": ["Polygon"]});
    if lv95 {
        entry["crs"] = serde_json::from_str(LV95_PROJJSON).unwrap();
    }
    if let Some(paths) = covering {
        entry["covering"] = json!({ "bbox": paths });
    }
    let columns: serde_json::Map<String, Value> = columns
        .iter()
        .map(|c| (c.to_string(), entry.clone()))
        .collect();
    let geo =
        json!({"version": "1.1.0", "primary_column": primary, "columns": columns}).to_string();
    WriterProperties::builder()
        .set_key_value_metadata(Some(vec![KeyValue::new("geo".to_string(), geo)]))
        .build()
}

/// Writes one of the fixtures through `ArrowWriter`: `d` is a decimal of `precision` and `scale`, and the covering shapes write decimal(39, 0).
pub fn write_wide_decimal(path: &Path, shape: WideDecimalShape, precision: u8, scale: i8) {
    use WideDecimalShape as S;
    let cov = shape >= S::CoveringStruct;
    let (precision, scale) = if cov { (39, 0) } else { (precision, scale) };
    let lv95 = shape == S::CoveringStructLv95 || !cov;
    let boxes = wide_decimal_boxes(lv95);
    let polygons = BinaryArray::from_iter_values(boxes.iter().map(wide_decimal_polygon));
    let (mut fields, mut cols) = (Vec::new(), Vec::<ArrayRef>::new());
    let mut add = |name: &str, array: ArrayRef| {
        fields.push(Field::new(name, array.data_type().clone(), true));
        cols.push(array);
    };
    add("id", Arc::new(UInt64Array::from(vec![1, 2, 3, 4, 5])));
    add("geometry", Arc::new(polygons));
    add("k", Arc::new(Int64Array::from(vec![1, 2, 3, 4, 5])));
    add(
        "d",
        decimal_array(precision, scale, wide_decimal_values(scale)),
    );
    let coord = |c: usize| decimal_array(39, 0, boxes.iter().map(|b| Some(b[c] as i128)).collect());
    let names = ["xmin", "ymin", "xmax", "ymax"];
    let nested = matches!(shape, S::CoveringStruct | S::CoveringStructLv95);
    match shape {
        S::WithZone => {
            let zones = "residential industrial agricultural civic residential";
            add(
                "zone",
                Arc::new(StringArray::from(zones.split(' ').collect::<Vec<_>>())),
            );
        }
        S::CoveringStruct | S::CoveringStructLv95 => {
            let leaves = Fields::from(
                names
                    .map(|n| Field::new(n, DataType::Decimal256(39, 0), true))
                    .to_vec(),
            );
            add(
                "bbox",
                Arc::new(StructArray::new(leaves, (0..4).map(coord).collect(), None)),
            );
        }
        S::CoveringTopLevel | S::CoveringAbsentPath => {
            (0..4)
                .filter(|c| !(shape == S::CoveringAbsentPath && *c == 1))
                .for_each(|c| add(names[c], coord(c)));
        }
        S::AllTypes => {
            for (i, t) in "Utf8 Boolean Int8 Int16 Int32 UInt8 UInt16 UInt32 Float32 Float64"
                .split(' ')
                .enumerate()
            {
                add(&format!("t{i}"), new_null_array(&t.parse().unwrap(), 5));
            }
            add(
                "dec",
                decimal_array(10, 2, vec![Some(1), Some(-5), None, Some(7), Some(0)]),
            );
            let child = Fields::from(vec![Field::new("c", DataType::Decimal256(39, 0), true)]);
            add("s", Arc::new(StructArray::new(child, vec![coord(0)], None)));
        }
        S::Plain | S::GeometryNamedD => {}
    }
    let prefix: &[&str] = if nested { &["bbox"] } else { &[] };
    let p = |n: &str| json!([prefix, &[n][..]].concat());
    let paths = cov.then(
        || json!({"xmin": p("xmin"), "ymin": p("ymin"), "xmax": p("xmax"), "ymax": p("ymax")}),
    );
    let (primary, columns): (&str, &[&str]) = if shape == S::GeometryNamedD {
        ("d", &["geometry", "d"])
    } else {
        ("geometry", &["geometry"])
    };
    let props = wide_decimal_props(primary, columns, lv95, paths);
    let schema = Arc::new(Schema::new(fields));
    let batch = RecordBatch::try_new(schema.clone(), cols).unwrap();
    let mut w = ArrowWriter::try_new(File::create(path).unwrap(), schema, Some(props)).unwrap();
    w.write(&batch).unwrap();
    w.close().unwrap();
}

/// Writes the `Plain` shape at scale 0 through the crate's own file writer, for the layouts `ArrowWriter` does not write: a byte-array decimal (`fixed` None) and a
/// fixed-length one of `fixed` bytes wider than 32. The schema is parsed from its text, which sets the converted and the logical type both.
pub fn write_wide_decimal_low(path: &Path, fixed: Option<i32>, precision: u8) {
    let d = fixed.map_or("binary".to_string(), |n| {
        format!("fixed_len_byte_array({n})")
    });
    let text = format!("message schema {{ required int64 id (UINT_64); required binary geometry; required int64 k; optional {d} d (DECIMAL({precision}, 0)); }}");
    let schema = parquet::schema::parser::parse_message_type(&text).unwrap();
    let props = wide_decimal_props("geometry", &["geometry"], true, None);
    let file = File::create(path).unwrap();
    let mut w =
        parquet::file::writer::SerializedFileWriter::new(file, Arc::new(schema), Arc::new(props))
            .unwrap();
    let mut group = w.next_row_group().unwrap();
    let polygons: Vec<ByteArray> = wide_decimal_boxes(true)
        .iter()
        .map(|b| wide_decimal_polygon(b).into())
        .collect();
    let values = wide_decimal_values(0);
    let levels: Vec<i16> = values.iter().map(|v| v.is_some() as i16).collect();
    let pad = fixed.map_or(0, |n| n as usize - 16);
    let bytes: Vec<Vec<u8>> = values
        .iter()
        .flatten()
        .map(|v| {
            [
                vec![if *v < 0 { 255 } else { 0 }; pad],
                v.to_be_bytes().to_vec(),
            ]
            .concat()
        })
        .collect();
    let (flba, ba): (Vec<FixedLenByteArray>, Vec<ByteArray>) = (
        bytes.iter().cloned().map(Into::into).collect(),
        bytes.iter().cloned().map(Into::into).collect(),
    );
    for index in 0..4 {
        let mut c = group.next_column().unwrap().unwrap();
        match index {
            0 | 2 => c
                .typed::<Int64Type>()
                .write_batch(&[1, 2, 3, 4, 5], None, None)
                .unwrap(),
            1 => c
                .typed::<ByteArrayType>()
                .write_batch(&polygons, None, None)
                .unwrap(),
            _ if fixed.is_some() => c
                .typed::<FixedLenByteArrayType>()
                .write_batch(&flba, Some(&levels), None)
                .unwrap(),
            _ => c
                .typed::<ByteArrayType>()
                .write_batch(&ba, Some(&levels), None)
                .unwrap(),
        };
        c.close().unwrap();
    }
    group.close().unwrap();
    w.close().unwrap();
}

/// The 16 values of `d` in [`write_date_column`], row by row (`id` 1 to 16): the 14 stored days of run 3a (the 32-bit minimum, +1, +2; -719163; -719162; -1; 0; 1; 2932895; 2932896;
/// 2932897; the maximum less 2, less 1, the maximum), then 19797, then a missing value. -719162 is 0001-01-01 and 2932896 is 9999-12-31: seven values lie inside the years 1 to 9999 and eight outside.
pub const DATE_COLUMN_DAYS: [Option<i32>; 16] = [
    Some(i32::MIN),
    Some(i32::MIN + 1),
    Some(i32::MIN + 2),
    Some(-719_163),
    Some(-719_162),
    Some(-1),
    Some(0),
    Some(1),
    Some(2_932_895),
    Some(2_932_896),
    Some(2_932_897),
    Some(i32::MAX - 2),
    Some(i32::MAX - 1),
    Some(i32::MAX),
    Some(19_797),
    None,
];

/// Writes the date fixture through `ArrowWriter`, as [`write_wide_decimal`] writes its files: `id` 1 to 16, `geometry` (a polygon, declared LV95), `d` (`Date32`,
/// [`DATE_COLUMN_DAYS`]), `zone` (text, "a" and "b" in turn) and the covering box `bbox` (a struct of four `Float64` leaves, named by the file's `geo` key).
pub fn write_date_column(path: &Path) {
    use arrow::array::{Date32Array, Float64Array};
    let boxes: Vec<[f64; 4]> = (1..=DATE_COLUMN_DAYS.len())
        .map(|i| [2.6e6 + 1e3 * i as f64, 1.2e6 + 1e3 * i as f64])
        .map(|[x, y]| [x, y, x + 500.0, y + 500.0])
        .collect();
    let polygons = BinaryArray::from_iter_values(boxes.iter().map(wide_decimal_polygon));
    let names = ["xmin", "ymin", "xmax", "ymax"];
    let leaves = Fields::from(
        names
            .map(|n| Field::new(n, DataType::Float64, false))
            .to_vec(),
    );
    let leaf = |c: usize| -> ArrayRef {
        Arc::new(Float64Array::from_iter_values(boxes.iter().map(|b| b[c])))
    };
    let bbox = StructArray::new(leaves, (0..4).map(leaf).collect(), None);
    let zones: Vec<&str> = (0..DATE_COLUMN_DAYS.len())
        .map(|i| if i % 2 == 0 { "a" } else { "b" })
        .collect();
    let cols: Vec<(&str, ArrayRef, bool)> = vec![
        (
            "id",
            Arc::new(UInt64Array::from_iter_values(
                1..=DATE_COLUMN_DAYS.len() as u64,
            )),
            false,
        ),
        ("geometry", Arc::new(polygons), false),
        (
            "d",
            Arc::new(Date32Array::from(DATE_COLUMN_DAYS.to_vec())),
            true,
        ),
        ("zone", Arc::new(StringArray::from(zones)), true),
        ("bbox", Arc::new(bbox), false),
    ];
    let schema = Arc::new(Schema::new(
        cols.iter()
            .map(|(n, a, nullable)| Field::new(*n, a.data_type().clone(), *nullable))
            .collect::<Vec<_>>(),
    ));
    let batch = RecordBatch::try_new(
        schema.clone(),
        cols.into_iter().map(|(_, a, _)| a).collect(),
    )
    .unwrap();
    let path_of = |n: &str| json!(["bbox", n]);
    let covering = json!({"xmin": path_of("xmin"), "ymin": path_of("ymin"), "xmax": path_of("xmax"), "ymax": path_of("ymax")});
    let props = wide_decimal_props("geometry", &["geometry"], true, Some(covering));
    let mut w = ArrowWriter::try_new(File::create(path).unwrap(), schema, Some(props)).unwrap();
    w.write(&batch).unwrap();
    w.close().unwrap();
}

/// Writes a GeoParquet file whose footer holds one key named `geo` for each entry of `geos`, in the
/// given order: `Some(text)` writes that text, `None` writes the key with no value. `between` other
/// footer keys, named `filler_<k>_<j>`, stand between each two `geo` keys. The file has ten rows and
/// the columns `id`, `geometry`, `geom_far`, `bbox` and `bbox_far`, in EPSG:2056, as the tests of
/// `geo_metadata_declared_twice.rs` write them; the text of a `geo` key is the caller's own and is
/// never read or corrected here. `ArrowWriter` writes it directly: a DuckDB copy would write its own
/// key, and `layout::rewrite` names every footer key in one struct. Test support only.
pub fn write_with_geo_keys(path: &Path, geos: &[Option<&str>], between: usize) {
    const N: u64 = 10;
    let polys = |dx: f64| -> ArrayRef {
        let mut b = BinaryBuilder::new();
        for i in 0..N {
            let (e, n) = (2_600_000.0 + i as f64 + dx, 1_200_000.0 + i as f64);
            b.append_value(encode_polygon(&[vec![
                [e, n],
                [e + 1.0, n],
                [e + 1.0, n + 1.0],
                [e, n],
            ]]));
        }
        Arc::new(b.finish())
    };
    let boxes = |dx: f64| -> ArrayRef {
        let col = |base: f64, d: f64| -> ArrayRef {
            Arc::new(Float64Array::from_iter_values(
                (0..N).map(|i| base + i as f64 + d),
            ))
        };
        let fields: Fields = ["xmin", "ymin", "xmax", "ymax"]
            .iter()
            .map(|n| Field::new(*n, DataType::Float64, false))
            .collect();
        let arrays = vec![
            col(2_600_000.0, dx),
            col(1_200_000.0, 0.0),
            col(2_600_001.0, dx),
            col(1_200_001.0, 0.0),
        ];
        Arc::new(StructArray::new(fields, arrays, None))
    };
    let cols: Vec<(&str, ArrayRef)> = vec![
        ("id", Arc::new(UInt64Array::from_iter_values(0..N))),
        ("geometry", polys(0.0)),
        ("geom_far", polys(10_000.0)),
        ("bbox", boxes(0.0)),
        ("bbox_far", boxes(1_000_000.0)),
    ];
    let fields: Vec<Field> = cols
        .iter()
        .map(|(n, a)| Field::new(*n, a.data_type().clone(), false))
        .collect();
    let schema = Arc::new(Schema::new(fields));
    let arrays = cols.into_iter().map(|(_, a)| a).collect();
    let batch = RecordBatch::try_new(schema.clone(), arrays).unwrap();
    let mut kv = Vec::new();
    for (k, geo) in geos.iter().enumerate() {
        if k > 0 {
            for j in 0..between {
                kv.push(KeyValue::new(format!("filler_{k}_{j}"), format!("v{j}")));
            }
        }
        kv.push(KeyValue::new("geo".to_string(), geo.map(str::to_string)));
    }
    let props = WriterProperties::builder()
        .set_key_value_metadata(Some(kv))
        .build();
    let mut w = ArrowWriter::try_new(File::create(path).unwrap(), schema, Some(props)).unwrap();
    w.write(&batch).unwrap();
    w.close().unwrap();
}
