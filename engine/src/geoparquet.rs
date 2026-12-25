// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! Parsing of the GeoParquet `geo` file-level metadata, and the **format-governed** admission
//! rules that read from it.
//!
//! Pure functions over the JSON document, kept apart from the DuckDB read so the admission rules
//! can be tested without a database. What this file establishes — CRS identity, the CRS definition,
//! the declared axis order, the **data's** axis order, the covering bbox column — is what `crs.rs`
//! then admits or refuses.
//!
//! **This module is the only site that establishes the data's axis order.** `crs.rs` decides who
//! supplied a CRS (file, caller, or — since Brief A P1 — the format's own rule); it never decides
//! what order the coordinates are in.
//!
//! **What changed at Brief A P1, and what did not.** An *absent* `crs` key is admitted as
//! OGC:CRS84 under GeoParquet's own published rule, whose text is pinned in-tree
//! (`engine/ADMISSION-PREREGISTRATION.md` Appendix A), and the admission is recorded with the
//! provenance `crs:format-default`, the spec version, and the pinned-rule reference it relied on.
//! An explicit `"crs": null` is **unchanged**: the file says its CRS is undefined or unknown, and
//! no rule answers for it — `CrsUndeclared` unless the caller asserts. A file declaring a spec
//! version whose governing text is not pinned in this tree takes **no** format rule at all: reading
//! a rule and remembering one are different things (`docs/01` principle 8).

use std::borrow::Cow;
use std::collections::HashMap;

use serde_json::Value;

use crate::addressability::render_visible_escape;
use crate::crs::AxisOrder;
use crate::error::{EngineError, Result};

/// The GeoParquet versions whose governing `crs` text is pinned in this tree — **R-C1's
/// precondition** (`engine/ADMISSION-PREREGISTRATION.md` §2b).
///
/// The pin is `engine/ADMISSION-PREREGISTRATION.md` Appendix A (URL, commit, UTC retrieval time,
/// sha256, byte count, verbatim quote, entry-51 discipline). A file declaring any other version —
/// including `2.0.0`, which has no release tag to pin and is pinned there only at `v2.0.0-rc.1` and
/// at `main` — takes no format rule from this module.
pub const PINNED_SPEC_VERSIONS: [&str; 2] = ["1.0.0", "1.1.0"];

/// Where the pinned text lives, carried into the record so a reader of a `describe` can find the
/// bytes the rule was read from rather than take the rule on this engine's word.
pub const PINNED_RULE_RECORD: &str = "engine/ADMISSION-PREREGISTRATION.md#appendix-a";

/// The CRS an absent `crs` key resolves to, by the format's own rule.
pub const FORMAT_DEFAULT_CRS: &str = "OGC:CRS84";

/// Rule fragment for the absent-key default. Pinned at `ADMISSION-PREREGISTRATION.md:322` (1.0.0)
/// and `:351` (1.1.0); 1.1.0's sentence reads, verbatim:
///
/// > If the `crs` key does not exist, all coordinates in the geometries MUST use longitude,
/// > latitude based on the WGS84 datum, and the default value is
/// > [OGC:CRS84](https://www.opengis.net/def/crs/OGC/1.3/CRS84) for CRS-aware implementations. Note
/// > that a missing `crs` key has different meaning than a `crs` key set to `null` (see below).
const RULE_CRS_ABSENT_DEFAULT: &str = "crs-absent-default";

/// Rule fragment for the WKB coordinate-order override. Pinned at
/// `spikes/item8-crs-catalog-extension/README.md:62-65`, verbatim:
///
/// > **Coordinate axis order** — The axis order of the coordinates in WKB stored in a GeoParquet
/// > follows the de facto standard for axis order in WKB and is therefore always (x, y) where x is
/// > easting or longitude and y is northing or latitude. This ordering explicitly overrides the
/// > axis order as specified in the CRS. This follows the precedent of GeoPackage, see the note in
/// > their spec.
const RULE_COORDINATE_AXIS_ORDER: &str = "coordinate-axis-order";

/// The most rows the `sample` sanity level reads — **declared, not discovered** (ADR-010 rule 6),
/// `engine/ADMISSION-PREREGISTRATION.md` §7: one row group at the row-group figure the tree already
/// records. The read is of the covering bbox columns only, never of the WKB.
pub const SANITY_SAMPLE_MAX_ROWS: usize = 8_192;

/// The coordinate domain of OGC:CRS84, in its own units.
pub const CRS84_MAX_ABS_X: f64 = 180.0;
/// See [`CRS84_MAX_ABS_X`].
pub const CRS84_MAX_ABS_Y: f64 = 90.0;

/// Where the dataset's CRS came from — **a recorded fact, never a judgement** (ADR-015 Amendment 1,
/// item 5; Brief A settled boundary 1).
///
/// None of these values is an equivalence finding, and none says anything about whether the file's
/// producer conformed to the rule that was read.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum CrsProvenance {
    /// The file's own `crs` member.
    Declared,
    /// A caller's assertion over a file that declares nothing (unchanged by this cut).
    Asserted,
    /// The format's published rule for an absent `crs` key.
    FormatDefault,
}

impl CrsProvenance {
    pub fn as_str(self) -> &'static str {
        match self {
            Self::Declared => "crs:declared",
            Self::Asserted => "crs:asserted",
            Self::FormatDefault => "crs:format-default",
        }
    }
}

/// Where the **data's** axis order came from. The definition's own declared order is a separate
/// recorded fact and is never discarded (boundary 1).
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum AxisProvenance {
    /// Established from the CRS definition — the file's, or the caller's assertion.
    Declared,
    /// Established from the format's specification, with its version.
    FormatOverride,
}

impl AxisProvenance {
    pub fn as_str(self) -> &'static str {
        match self {
            Self::Declared => "axis:declared",
            Self::FormatOverride => "axis:format-override",
        }
    }
}

/// What the range check was decided from at this open — **an assurance level, not a verdict**
/// (boundary 2; R-S1).
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum SanityLevel {
    /// Footer-resident facts only: the geometry column's `bbox` member, or Parquet statistics on
    /// the covering bbox columns.
    Metadata,
    /// The **first row group** of the covering bbox columns, capped at [`SANITY_SAMPLE_MAX_ROWS`],
    /// and nothing else (R-S1; `ADMISSION-PREREGISTRATION.md` §13 B). The recorded reason names the
    /// row group's own row count, or the capped form where the cap is what bounded the read.
    Sample,
    /// Neither was available, or no format rule was applied. Recorded as `none`; the reason says
    /// which. **Not checked — never "passed".**
    NotChecked,
}

impl SanityLevel {
    pub fn as_str(self) -> &'static str {
        match self {
            Self::Metadata => "metadata",
            Self::Sample => "sample",
            Self::NotChecked => "none",
        }
    }
}

/// The coordinate unit recorded for one admission — a fact established from one of **two named
/// sources** ([`CoordinateUnitSource`]) and never inferred.
///
/// `engine/ADMISSION-PREREGISTRATION.md` §14 item I fixes the first source — the admitted CRS
/// definition's own coordinate-system axes — and what the unreadable cases record. §14 item V adds
/// the second on the human's ruling of 2026-09-11 (DECISIONS-PENDING entry 81 = "(b),
/// unit:format-rule beside unit:definition"): the pinned format rule that supplied the CRS also
/// supplies the unit. The rule both serve is ADR-013 Amendment 1, item 2 ("the unit is
/// read from the CRS definition and recorded as a fact of the instance — never inferred from the
/// identifier string […], and never defaulted" — the elision is its `docs/05` parenthetical), as
/// clarified by that amendment's "Clarification appended 2026-09-11": a rule-sourced unit is a
/// distinct, recorded source, and the identifier string stays forbidden as one.
///
/// **`Unestablished` is not a refusal and not an instance.** It is what the record says when the
/// two axes disagree, when the `unit` member is missing, when its form is one this reader takes no
/// name from, or when there was neither a definition to read nor a format rule that supplied the
/// CRS.
///
/// **Nothing here is normalized.** A name that is neither `degree` nor `metre` is carried in
/// [`Self::Named`] exactly as the definition spells it; folding case or mapping synonyms would be
/// this reader deciding that two spellings mean one unit, which is a definitional-equivalence
/// judgement (`docs/05`) it is not entitled to make.
#[derive(Clone, Debug, PartialEq, Eq)]
pub enum CoordinateUnit {
    /// The angular degree — both axes, by name.
    Degree,
    /// The linear metre — both axes, by name.
    Metre,
    /// Another name, both axes agreeing, recorded exactly as read.
    Named(String),
    /// No unit was established. See the type's own note: not a refusal, not an instance.
    Unestablished,
}

impl CoordinateUnit {
    pub fn as_str(&self) -> &str {
        match self {
            Self::Degree => "degree",
            Self::Metre => "metre",
            Self::Named(name) => name.as_str(),
            Self::Unestablished => "unestablished",
        }
    }

    /// The name as read, mapped onto the two spellings this engine names and nothing else.
    fn from_name(name: String) -> Self {
        match name.as_str() {
            "degree" => Self::Degree,
            "metre" => Self::Metre,
            // **Bounded here, at the one construction site** (ADR-010 rule 6: declared, not
            // discovered), at Brief A P3. `Named` holds a string taken verbatim
            // from a file's own PROJJSON, and `describe` and a published bundle's manifest echo it;
            // unbounded, a file could put an arbitrarily long unit name into both. Truncating, not
            // refusing: a unit name is a recorded fact rather than an admission gate, and a file
            // should not fail to open over one. The truncation is **shown**, never silent.
            _ => Self::Named(cap_unit_name(name)),
        }
    }
}

/// The declared ceiling on a recorded coordinate-unit name (ADR-010 rule 6).
///
/// Sized in the shape of `MAX_CRS_DEFINITION_BYTES` (`crs.rs`) and by the same kind of reasoning:
/// real unit names in PROJJSON are a handful of characters ("US survey foot" is 14). Declared, not
/// measured, and deliberately far above anything a definition legitimately carries.
pub const MAX_UNIT_NAME_BYTES: usize = 128;

/// Truncate a unit name to [`MAX_UNIT_NAME_BYTES`] and **say that it was truncated**.
///
/// Truncation happens on a character boundary, so the result is always valid UTF-8 and may be
/// shorter than the ceiling for a multi-byte name — a bound on bytes, honoured in characters.
fn cap_unit_name(name: String) -> String {
    if name.len() <= MAX_UNIT_NAME_BYTES {
        return name;
    }
    let mut end = MAX_UNIT_NAME_BYTES;
    while end > 0 && !name.is_char_boundary(end) {
        end -= 1;
    }
    format!(
        "{} (truncated at the declared {MAX_UNIT_NAME_BYTES}-byte ceiling)",
        &name[..end]
    )
}

/// Where a recorded [`CoordinateUnit`] was established from.
///
/// **Two classes, because this engine reaches exactly two** — each one something it actually did:
/// it read a definition, or it applied a format rule whose text is pinned in this tree
/// (`ADMISSION-PREREGISTRATION.md` §14 item V, the human's ruling of 2026-09-11 on
/// DECISIONS-PENDING entry 81). They stay apart on the record so a reader can tell a
/// declared-degrees file from a rule-defaulted one — the "Consequences" of ADR-013 Amendment 1's
/// clarification of the same date.
///
/// What is **not** a class here, and will not become one: the identifier string. `docs/05` decides
/// CRS identity by comparing definitions and never by name comparison, and that amendment's
/// item 2 forbids a unit inferred from an identifier — unchanged by entry 81.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum CoordinateUnitSource {
    /// A CRS definition was there to read, and its axes are what was read.
    Definition,
    /// No definition was there: the **pinned format rule** supplied the CRS (R-C2's absent-key
    /// default) and the same rule states the unit — its default names OGC:CRS84, whose axes are
    /// longitude and latitude in degrees (`ADMISSION-PREREGISTRATION.md` §14 item V; ADR-013
    /// Amendment 1's clarification, "Decision").
    ///
    /// Nothing was read from a definition and **none was invented**: the record still carries no
    /// definition and no declared axis order for such an admission, because the file carries
    /// neither.
    FormatRule,
}

impl CoordinateUnitSource {
    pub fn as_str(self) -> &'static str {
        match self {
            Self::Definition => "unit:definition",
            Self::FormatRule => "unit:format-rule",
        }
    }
}

/// The three states of the `crs` key, which are **three different facts** and must not collapse
/// into two: 1.1.0 says so in its own words (`ADMISSION-PREREGISTRATION.md:351`, "a missing `crs`
/// key has different meaning than a `crs` key set to `null`").
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum CrsKeyState {
    /// The key is present and is an object.
    Declared,
    /// The key is present and is `null` — the file says its CRS is undefined or unknown.
    ExplicitNull,
    /// The key is not there at all.
    Absent,
}

/// What the format's rules established for one file, before any caller assertion is consulted.
///
/// `admissible_crs` is what `crs::admit` is handed as "what the file declares", and **its axis
/// order is the data's order**, not necessarily the definition's. `declared_axis_order` retains the
/// definition's own order whenever a definition existed, so a later reprojection or export still
/// has the file fact (boundary 1: never discarded).
#[derive(Clone, Debug, Default)]
pub struct FormatSemantics {
    pub admissible_crs: Option<(String, Option<String>, AxisOrder)>,
    pub crs_provenance: Option<CrsProvenance>,
    pub axis_provenance: Option<AxisProvenance>,
    pub declared_axis_order: Option<AxisOrder>,
    pub format_rule_reference: Option<String>,
    /// Set when R-C1's precondition failed on an absent key: the `detail` the existing
    /// `CrsUndeclared` refusal must carry, naming the unpinned version. `None` leaves the refusal
    /// exactly as it is today.
    pub undeclared_detail: Option<String>,
}

/// The admission facts recorded on the envelope for one open — additive to every field that was
/// already there, none of which changes.
#[derive(Clone, Debug)]
pub struct AdmissionRecord {
    pub crs_provenance: CrsProvenance,
    pub axis_provenance: AxisProvenance,
    /// Present whenever a CRS definition existed; absent for the format-default admission, where
    /// there is no definition in the file to retain.
    pub declared_axis_order: Option<AxisOrder>,
    /// `geoparquet:<version>#<rule>` — absent when no format rule was applied.
    pub format_rule_reference: Option<String>,
    /// The unit of this admission's two coordinate axes, or `unestablished` — the admitted
    /// definition's own declaration, or the pinned format rule's where the rule supplied the CRS.
    /// Established by [`coordinate_unit_for_admission`] and nowhere else.
    pub coordinate_unit: CoordinateUnit,
    /// Which of the two sources was consulted — **including where consulting it established
    /// nothing** (the definition branch: a definition was there and said no single unit). It
    /// answers "what was consulted", not "was a unit found"; the second question is
    /// `coordinate_unit`'s and the two are different facts. Absent where neither source existed.
    pub coordinate_unit_source: Option<CoordinateUnitSource>,
    pub sanity_level: SanityLevel,
    pub sanity_reason: String,
}

/// The path to one covering-bbox component, e.g. `["bbox", "xmin"]`.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct FieldPath(pub Vec<String>);

impl FieldPath {
    /// Renders the path as a SQL column reference. Every segment is a quoted identifier, so a
    /// column named `"; DROP` is a column name and not a statement.
    pub fn to_sql(&self) -> String {
        self.0
            .iter()
            .map(|seg| format!("\"{}\"", seg.replace('"', "\"\"")))
            .collect::<Vec<_>>()
            .join(".")
    }
}

#[derive(Clone, Debug, PartialEq)]
pub struct CoveringBbox {
    pub xmin: FieldPath,
    pub ymin: FieldPath,
    pub xmax: FieldPath,
    pub ymax: FieldPath,
}

/// What the file says about its primary geometry column.
#[derive(Clone, Debug)]
pub struct GeoMeta {
    pub version: String,
    pub primary_column: String,
    pub encoding: String,
    /// The column's `geometry_types` as declared, in declared order and case as written. **`None`
    /// exactly when the key is absent**; `Some` of an empty list is an explicit empty declaration.
    /// A file that declares a member that is not a string is refused at open, so a `Some` list is
    /// always names.
    pub geometry_types: Option<Vec<String>>,
    /// `(identifier, definition_json, axis_order)` — `None` when the file declares no CRS.
    ///
    /// The axis order here is **the definition's own**, exactly as it always was. The data's order
    /// is established separately, in [`format_semantics`].
    pub declared_crs: Option<(String, Option<String>, AxisOrder)>,
    pub covering: Option<CoveringBbox>,
    /// Which of the three `crs` states the file is in. Kept apart from `declared_crs`, which
    /// answers only "is there a definition" and cannot tell an absent key from an explicit null.
    pub crs_key: CrsKeyState,
    /// The geometry column's own `bbox` member as `[xmin, ymin, xmax, ymax]`, when it carries one.
    /// Footer-resident, so reading it is not a read of the data.
    pub bbox: Option<[f64; 4]>,
}

impl GeoMeta {
    pub fn parse(json: &str) -> Result<Self> {
        let root: Value = serde_json::from_str(json)
            .map_err(|e| EngineError::GeoMetadata(format!("`geo` is not JSON: {e}")))?;
        // A member the open reads, given twice with values that differ, is refused here, before
        // any member is judged: `root` keeps the last of such members and says nothing.
        check_repeated_members(json, root.get("primary_column").and_then(Value::as_str))?;

        let version = root
            .get("version")
            .and_then(Value::as_str)
            .ok_or_else(|| EngineError::GeoMetadata("`geo.version` missing".into()))?
            .to_string();

        let primary_column = root
            .get("primary_column")
            .and_then(Value::as_str)
            .ok_or_else(|| EngineError::GeoMetadata("`geo.primary_column` missing".into()))?
            .to_string();

        let col = root
            .get("columns")
            .and_then(|c| c.get(&primary_column))
            .ok_or_else(|| {
                EngineError::GeoMetadata(format!(
                    "`geo.columns.{primary_column}` missing, but it is named as the primary column"
                ))
            })?;

        let encoding = col
            .get("encoding")
            .and_then(Value::as_str)
            .ok_or_else(|| EngineError::GeoMetadata("`geo.columns.*.encoding` missing".into()))?
            .to_string();

        // Three states, kept apart (ADR-034 Decisions 2 and 3): the key absent (`None`), an explicit
        // empty list (`Some([])`), and a list of names. A value that is not a list of strings is a
        // refusal and is never folded into either of the first two.
        let geometry_types = match col.get("geometry_types") {
            None => None,
            Some(Value::Array(members)) => {
                let mut names = Vec::with_capacity(members.len());
                for (i, member) in members.iter().enumerate() {
                    match member.as_str() {
                        Some(name) => names.push(name.to_string()),
                        None => {
                            return Err(EngineError::GeoMetadata(format!(
                                "[P6 placeholder] `geo.columns.*.geometry_types` member {i} is not \
                                 a string"
                            )))
                        }
                    }
                }
                Some(names)
            }
            Some(_) => {
                return Err(EngineError::GeoMetadata(
                    "[P6 placeholder] `geo.columns.*.geometry_types` is not a list".into(),
                ))
            }
        };

        // Three distinguishable states, only one of which is "the file declares a CRS":
        //   key present and an object -> declared
        //   key present and null      -> the file states its CRS is undefined or unknown
        //   key absent                -> the format's OGC:CRS84 rule, applied in `format_semantics`
        //                                under R-C1's pinned-version precondition and never here
        let (declared_crs, crs_key) = match col.get("crs") {
            Some(Value::Object(_)) => {
                let crs = col.get("crs").unwrap();
                let axis = axis_order_from_projjson(crs)?;
                (
                    Some((identifier_from_projjson(crs), Some(crs.to_string()), axis)),
                    CrsKeyState::Declared,
                )
            }
            Some(Value::Null) => (None, CrsKeyState::ExplicitNull),
            None => (None, CrsKeyState::Absent),
            // A `crs` that is neither an object nor null is not a definition this reader can use
            // and is not the absent key either; treated as the file having stated something
            // unusable, which is `ExplicitNull`'s outcome (refused, assertion admissible) rather
            // than the format default's.
            Some(_) => (None, CrsKeyState::ExplicitNull),
        };

        let covering = col
            .get("covering")
            .and_then(|c| c.get("bbox"))
            .map(parse_covering)
            .transpose()?;
        let bbox = col.get("bbox").and_then(parse_bbox_member);

        Ok(Self {
            version,
            primary_column,
            encoding,
            geometry_types,
            declared_crs,
            covering,
            crs_key,
            bbox,
        })
    }
}

/// The seven facts in which another `geo` key can differ from the one the open reads, in the order
/// the record lists them (the form's §2.4). `crs_key` and the definition text of `declared_crs`
/// count together as [`Self::Crs`].
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum GeoFact {
    Version,
    PrimaryColumn,
    Encoding,
    GeometryTypes,
    Crs,
    Covering,
    Bbox,
}

impl GeoFact {
    const ALL: [GeoFact; 7] = [
        Self::Version,
        Self::PrimaryColumn,
        Self::Encoding,
        Self::GeometryTypes,
        Self::Crs,
        Self::Covering,
        Self::Bbox,
    ];
}

/// What the open recorded of the other `geo` keys of a file, made only where there is something to
/// tell: another key differs from the first in a fact the engine reads, or cannot be used. It holds
/// no text from the file. Its product callers are `kernel::skp::describe_dataset`, and the refusal of
/// `Dataset::open` that says the file declares no CRS, which reads `keys` and `some_unusable`.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct OtherGeoKeys {
    /// The number of `geo` keys in the file, the first included.
    pub keys: u32,
    /// Each fact in which at least one other key that can be read differs, once, in [`GeoFact`]'s
    /// order.
    pub differs_in: Vec<GeoFact>,
    /// At least one other key cannot be used: no value, not UTF-8, no JSON, or a `GeoMeta::parse`
    /// refusal.
    pub some_unusable: bool,
}

impl OtherGeoKeys {
    /// Compares each of `others` (the values of the file's later `geo` keys, in order) with `first`,
    /// the key the open reads, whose value is `first_bytes`. A value whose bytes equal the first's
    /// is skipped; any other is parsed once, and a fault in it is never an error of the open.
    /// Values are compared as the engine stores them, member by member.
    pub(crate) fn of(first_bytes: &[u8], first: &GeoMeta, others: &[&[u8]]) -> Option<Self> {
        let mut differs = [false; 7];
        let mut some_unusable = false;
        for other in others {
            if *other == first_bytes {
                continue;
            }
            let Some(o) = read_other_key(other) else {
                some_unusable = true;
                continue;
            };
            // Both patterns name all eight fields: a field added to `GeoMeta` does not compile
            // until it is judged here.
            let GeoMeta {
                version,
                primary_column,
                encoding,
                geometry_types,
                declared_crs,
                covering,
                crs_key,
                bbox,
            } = first;
            let GeoMeta {
                version: o_version,
                primary_column: o_primary_column,
                encoding: o_encoding,
                geometry_types: o_geometry_types,
                declared_crs: o_declared_crs,
                covering: o_covering,
                crs_key: o_crs_key,
                bbox: o_bbox,
            } = &o;
            let definition = |c: &Option<(String, Option<String>, AxisOrder)>| {
                c.as_ref().and_then(|(_, def, _)| def.clone())
            };
            let found = [
                version != o_version,
                primary_column != o_primary_column,
                encoding != o_encoding,
                geometry_types != o_geometry_types,
                crs_key != o_crs_key || definition(declared_crs) != definition(o_declared_crs),
                covering != o_covering,
                bbox != o_bbox,
            ];
            for (d, f) in differs.iter_mut().zip(found) {
                *d |= f;
            }
        }
        let differs_in: Vec<GeoFact> = GeoFact::ALL
            .iter()
            .zip(differs)
            .filter_map(|(f, d)| d.then_some(*f))
            .collect();
        if differs_in.is_empty() && !some_unusable {
            return None;
        }
        Some(Self {
            keys: others.len() as u32 + 1,
            differs_in,
            some_unusable,
        })
    }
}

/// The value of another `geo` key as the open reads it: UTF-8, then [`GeoMeta::parse`]. `None` is a
/// key that cannot be used. The one reading, for [`OtherGeoKeys::of`] and for the refusal.
fn read_other_key(value: &[u8]) -> Option<GeoMeta> {
    std::str::from_utf8(value)
        .ok()
        .and_then(|text| GeoMeta::parse(text).ok())
}

/// Whether any of `others` (the values of the file's later `geo` keys) can be used and gives a CRS
/// as an object, for the geometry column it names. Called only where an open is refused, to say so
/// in the refusal. It stops at the first such key, and says nothing of a key that cannot be used.
pub(crate) fn any_other_gives_crs(others: &[&[u8]]) -> bool {
    others
        .iter()
        .any(|o| read_other_key(o).is_some_and(|m| m.declared_crs.is_some()))
}

/// Refuses a `geo` text that gives a member the open reads more than once with values that differ
/// (the form's §2.3 and §2.4, `governance/forms/engine/WHAT-THE-GEO-METADATA-DECLARES-A-REPEATED-MEMBER-IS-REFUSED-FULL-PREREGISTRATION.md`):
/// `serde_json`'s `Value` keeps the last of them and says nothing. `text` is what `serde_json` has
/// accepted; `primary` is the primary column's name from the parsed value, or `None`, and then only
/// the root's members are checked. One pass over the bytes: it enters only the objects of §2.3 and
/// everything inside an object `crs`, and skips other values by counting brackets outside strings.
/// Two values are equal when they parse as equal, parsed only where their bytes differ. A byte it
/// does not expect is [`EngineError::InternalInconsistency`], which no accepted text reaches.
fn check_repeated_members(text: &str, primary: Option<&str>) -> Result<()> {
    let mut walk = Walk {
        text,
        bytes: text.as_bytes(),
        pos: 0,
        primary,
        path: String::new(),
    };
    walk.space();
    match walk.bytes.get(walk.pos) {
        Some(b'{') => walk.object(Part::Root),
        _ => Ok(()),
    }
}

/// The object the walk is in; every member of [`Part::Crs`] counts, a [`Part::Leaf`] counts whole.
#[derive(Clone, Copy, PartialEq)]
enum Part {
    Root,
    Columns,
    Column,
    Covering,
    CoveringBbox,
    Crs,
    Leaf,
}

/// What a member of `part` is, or `None` where the open does not read it.
fn member_of(part: Part, name: &str, primary: Option<&str>) -> Option<Part> {
    Some(match (part, name) {
        (Part::Root, "version" | "primary_column") => Part::Leaf,
        (Part::Root, "columns") => Part::Columns,
        (Part::Columns, n) if Some(n) == primary => Part::Column,
        (Part::Column, "encoding" | "geometry_types" | "bbox") => Part::Leaf,
        (Part::Column, "crs") => Part::Crs,
        (Part::Column, "covering") => Part::Covering,
        (Part::Covering, "bbox") => Part::CoveringBbox,
        (Part::CoveringBbox, "xmin" | "ymin" | "xmax" | "ymax") => Part::Leaf,
        (Part::Crs, _) => Part::Crs,
        _ => return None,
    })
}

/// The refusal for a repeat; `path` runs from the root, joined by dots, a list place as `[0]`.
fn repeated_member(path: &str) -> EngineError {
    EngineError::GeoMetadata(format!("the file's `geo` metadata, which describes its geometry, gives `{path}` more than once, with values that differ. The engine does not choose between them, and it cannot tell which one is right. To end the refusal for this entry, write the file again with it given once. The file can still be refused for another entry"))
}

/// The refusal for a byte the walk does not expect, `n` being its place counted from 0.
fn unreadable(n: usize) -> EngineError {
    EngineError::InternalInconsistency {
        detail: format!("the JSON reader accepted the `geo` metadata, but the check for repeated members could not read it at byte {n}"),
    }
}

struct Walk<'a> {
    text: &'a str,
    bytes: &'a [u8],
    pos: usize,
    primary: Option<&'a str>,
    path: String,
}

impl<'a> Walk<'a> {
    fn unexpected(&self) -> EngineError {
        unreadable(self.pos.min(self.bytes.len()))
    }

    fn space(&mut self) {
        while matches!(self.bytes.get(self.pos), Some(b' ' | b'\t' | b'\n' | b'\r')) {
            self.pos += 1;
        }
    }

    fn expect(&mut self, byte: u8) -> Result<()> {
        match self.bytes.get(self.pos) {
            Some(b) if *b == byte => {
                self.pos += 1;
                Ok(())
            }
            _ => Err(self.unexpected()),
        }
    }

    /// At a `"`: past the closing one, giving the text's place. A backslash skips the byte after it.
    fn string(&mut self) -> Result<(usize, usize)> {
        self.expect(b'"')?;
        let start = self.pos;
        loop {
            match self.bytes.get(self.pos) {
                Some(b'"') => {
                    self.pos += 1;
                    return Ok((start, self.pos - 1));
                }
                Some(b'\\') => self.pos += 2,
                Some(_) => self.pos += 1,
                None => return Err(self.unexpected()),
            }
        }
    }

    /// A member's name as JSON reads it, so that two spellings of one name are one name.
    fn name(&mut self) -> Result<Cow<'a, str>> {
        let (start, end) = self.string()?;
        let text = self.text;
        let raw = text.get(start..end).ok_or_else(|| self.unexpected())?;
        if !raw.contains('\\') {
            return Ok(Cow::Borrowed(raw));
        }
        let quoted = text.get(start - 1..=end).ok_or_else(|| self.unexpected())?;
        serde_json::from_str::<String>(quoted)
            .map(Cow::Owned)
            .map_err(|_| self.unexpected())
    }

    /// Past one value, reading nothing in it: brackets are counted outside strings.
    fn skip(&mut self) -> Result<()> {
        let (from, mut depth) = (self.pos, 0usize);
        loop {
            let at = self.bytes.get(self.pos).copied();
            match at {
                Some(b'"') => {
                    self.string()?;
                    continue;
                }
                Some(b'{' | b'[') => depth += 1,
                Some(b'}' | b']') if depth > 0 => depth -= 1,
                Some(b',' | b'}' | b']' | b' ' | b'\t' | b'\n' | b'\r') | None if depth == 0 => {
                    return if self.pos == from {
                        Err(self.unexpected())
                    } else {
                        Ok(())
                    };
                }
                None => return Err(self.unexpected()),
                Some(_) => {}
            }
            self.pos += 1;
        }
    }

    /// After the opening byte and white space: true if the container is empty, its end read.
    fn empty(&mut self, close: u8) -> bool {
        self.space();
        let at_end = self.bytes.get(self.pos) == Some(&close);
        self.pos += usize::from(at_end);
        at_end
    }

    /// After an element: true at the closing byte, false after a comma.
    fn last(&mut self, close: u8) -> Result<bool> {
        self.space();
        match self.bytes.get(self.pos) {
            Some(b',') => self.pos += 1,
            Some(b) if *b == close => self.pos += 1,
            _ => return Err(self.unexpected()),
        }
        Ok(self.bytes[self.pos - 1] == close)
    }

    /// At a `{`: past its `}`. Each member that counts is walked, then compared with the one of
    /// its name before it, so a repeat inside an earlier occurrence is found.
    fn object(&mut self, part: Part) -> Result<()> {
        self.expect(b'{')?;
        let mut seen: HashMap<String, (usize, usize)> = HashMap::new();
        if self.empty(b'}') {
            return Ok(());
        }
        loop {
            self.space();
            let name = self.name()?;
            self.space();
            self.expect(b':')?;
            self.space();
            let (from, kept) = (self.pos, self.path.len());
            match member_of(part, &name, self.primary) {
                None => self.skip()?,
                Some(inner) => {
                    if !self.path.is_empty() {
                        self.path.push('.');
                    }
                    self.path.push_str(&render_visible_escape(&name));
                    match (inner, self.bytes.get(self.pos)) {
                        (Part::Leaf, _) => self.skip()?,
                        (_, Some(b'{')) => self.object(inner)?,
                        (_, Some(b'[')) if part == Part::Crs => self.array()?,
                        _ => self.skip()?,
                    }
                    if let Some(before) = seen.get(&*name) {
                        self.same(*before, (from, self.pos))?;
                    }
                    seen.insert(name.into_owned(), (from, self.pos));
                    self.path.truncate(kept);
                }
            }
            if self.last(b'}')? {
                return Ok(());
            }
        }
    }

    /// At a `[` inside `crs`: past its `]`; an element's place in the path is `[i]`.
    fn array(&mut self) -> Result<()> {
        self.expect(b'[')?;
        if self.empty(b']') {
            return Ok(());
        }
        let mut i = 0usize;
        loop {
            self.space();
            let kept = self.path.len();
            self.path.push_str(&format!("[{i}]"));
            match self.bytes.get(self.pos) {
                Some(b'{') => self.object(Part::Crs)?,
                Some(b'[') => self.array()?,
                _ => self.skip()?,
            }
            self.path.truncate(kept);
            if self.last(b']')? {
                return Ok(());
            }
            i += 1;
        }
    }

    /// Two occurrences of one member, by the places of their values: equal as parsed, or refused.
    fn same(&self, before: (usize, usize), now: (usize, usize)) -> Result<()> {
        let slice =
            |(from, to): (usize, usize)| self.text.get(from..to).ok_or_else(|| self.unexpected());
        let (a, b) = (slice(before)?, slice(now)?);
        let parse = |text: &str| serde_json::from_str::<Value>(text).map_err(|_| self.unexpected());
        let equal = a == b || parse(a)? == parse(b)?;
        if equal {
            Ok(())
        } else {
            Err(repeated_member(&self.path))
        }
    }
}

/// The column metadata's `bbox` member, as `[xmin, ymin, xmax, ymax]`.
///
/// GeoParquet writes four values in 2D and six when a z range is carried
/// (`[xmin, ymin, zmin, xmax, ymax, zmax]`); anything else is not a shape this reader takes a fact
/// from, and the member is treated as absent rather than reinterpreted.
fn parse_bbox_member(bbox: &Value) -> Option<[f64; 4]> {
    let arr = bbox.as_array()?;
    let n: Vec<f64> = arr.iter().filter_map(Value::as_f64).collect();
    match (arr.len(), n.len()) {
        (4, 4) => Some([n[0], n[1], n[2], n[3]]),
        (6, 6) => Some([n[0], n[1], n[3], n[4]]),
        _ => None,
    }
}

/// **R-C1…R-C5** (`engine/ADMISSION-PREREGISTRATION.md` §2b): what the format's own rules establish
/// for this file, before any caller assertion is consulted.
///
/// Rule by rule:
///
/// - **R-C1** the rules below apply only when the file's declared `geo.version` is one whose
///   governing text is pinned in-tree ([`PINNED_SPEC_VERSIONS`]). A file declaring anything else
///   takes no format rule; with an absent key it carries the `detail` that names the version, and
///   the existing `CrsUndeclared` refusal is what the caller sees.
/// - **R-C2** absent key → OGC:CRS84, `crs:format-default`, with the version and the pinned-rule
///   reference.
/// - **R-C3** explicit `null` → nothing is established here, exactly as before.
/// - **R-C4** a declared definition whose own axis order is not x-first → the **data** order comes
///   from the format's WKB rule ([`data_order_under_wkb_rule`]), `axis:format-override`, and the
///   definition's declared order is retained beside it.
/// - **R-C5** a declared x-first definition → admitted as declared, `axis:declared`, no rule
///   reference.
///
/// Nothing here is a statement about the file's producer: applying a format rule records what the
/// *format* states, and a producer that ignored the rule is not convicted or acquitted by it.
pub(crate) fn format_semantics(geo: &GeoMeta) -> FormatSemantics {
    let pinned = PINNED_SPEC_VERSIONS.contains(&geo.version.as_str());
    let reference = |rule: &str| Some(format!("geoparquet:{}#{rule}", geo.version));

    match geo.crs_key {
        CrsKeyState::Declared => {
            let Some((id, def, declared_axis)) = geo.declared_crs.clone() else {
                // `GeoMeta::parse` sets `Declared` only where it also produced a definition, so the
                // two cannot disagree today. If they ever do, the file is treated as having stated
                // something this reader cannot use — `ExplicitNull`'s outcome, refused with an
                // assertion admissible — rather than the open path panicking on a file's contents.
                return FormatSemantics::default();
            };
            if declared_axis.is_x_first() {
                // R-C5.
                FormatSemantics {
                    admissible_crs: Some((id, def, declared_axis)),
                    crs_provenance: Some(CrsProvenance::Declared),
                    axis_provenance: Some(AxisProvenance::Declared),
                    declared_axis_order: Some(declared_axis),
                    format_rule_reference: None,
                    undeclared_detail: None,
                }
            } else if pinned {
                // R-C4. The declared order is retained beside the data order, never replaced by it.
                FormatSemantics {
                    admissible_crs: Some((id, def, data_order_under_wkb_rule(declared_axis))),
                    crs_provenance: Some(CrsProvenance::Declared),
                    axis_provenance: Some(AxisProvenance::FormatOverride),
                    declared_axis_order: Some(declared_axis),
                    format_rule_reference: reference(RULE_COORDINATE_AXIS_ORDER),
                    undeclared_detail: None,
                }
            } else {
                // R-C1: no format rule. The declaration is handed on as it stands, and a non-x-first
                // order meets the same refusal it has always met.
                FormatSemantics {
                    admissible_crs: Some((id, def, declared_axis)),
                    crs_provenance: Some(CrsProvenance::Declared),
                    axis_provenance: Some(AxisProvenance::Declared),
                    declared_axis_order: Some(declared_axis),
                    format_rule_reference: None,
                    undeclared_detail: None,
                }
            }
        }
        // R-C3, unchanged: the file said "I do not know", and no rule may answer for it.
        CrsKeyState::ExplicitNull => FormatSemantics::default(),
        CrsKeyState::Absent => {
            if pinned {
                // R-C2. No definition travels with it: the rule names a CRS, and inventing PROJJSON
                // the file does not carry would be this engine writing a definition it did not read.
                FormatSemantics {
                    admissible_crs: Some((
                        FORMAT_DEFAULT_CRS.to_string(),
                        None,
                        AxisOrder::LongitudeLatitude,
                    )),
                    crs_provenance: Some(CrsProvenance::FormatDefault),
                    axis_provenance: Some(AxisProvenance::FormatOverride),
                    declared_axis_order: None,
                    format_rule_reference: reference(RULE_CRS_ABSENT_DEFAULT),
                    undeclared_detail: None,
                }
            } else {
                FormatSemantics {
                    undeclared_detail: Some(format!(
                        "the `crs` key is absent and `geo.version` is {}, whose text is not pinned \
                         in this tree ({}); no format rule is taken from a specification version \
                         this tree has not read",
                        geo.version, PINNED_RULE_RECORD
                    )),
                    ..FormatSemantics::default()
                }
            }
        }
    }
}

/// The **data's** axis order under GeoParquet's WKB rule — the one site in this engine that
/// establishes it (ADR-015 Amendment 1, item 1; that this is the only site is block-on-sight
/// condition 5 of the draft
/// `docs/adr/PROPOSED-amendment-to-ADR-015-format-governed-inputs-and-provenance-classes.md` at
/// 433413a, which is history and not ADR text).
///
/// The pinned passage (`spikes/item8-crs-catalog-extension/README.md:62-65`) states the coordinates
/// in WKB are "always (x, y) where x is easting or longitude and y is northing or latitude", and
/// that this "explicitly overrides the axis order as specified in the CRS". So a definition
/// declaring (northing, easting) or (latitude, longitude) describes a file whose coordinates are
/// stored the other way round, and **the declared order stays on the record** — this function
/// returns the data's order, it does not overwrite anything.
///
/// Nothing is transformed: no coordinate value changes, and `axis_normalization` stays
/// `none-performed`.
fn data_order_under_wkb_rule(declared: AxisOrder) -> AxisOrder {
    match declared {
        AxisOrder::EastingNorthing | AxisOrder::LongitudeLatitude => declared,
        AxisOrder::NorthingEasting => AxisOrder::EastingNorthing,
        AxisOrder::LatitudeLongitude => AxisOrder::LongitudeLatitude,
    }
}

/// Whether a bbox `[xmin, ymin, xmax, ymax]` lies inside OGC:CRS84's own domain.
///
/// **This can convict and can never confirm.** A `false` says the coordinates cannot be
/// longitude/latitude on WGS84, which is what the format-default rule assumed; a `true` says
/// nothing at all about the file. Brief A settled boundary 2, verbatim: *"A projected file inside
/// ±180/±90 is NOT detected by it"*.
pub fn inside_crs84_domain(bbox: [f64; 4]) -> bool {
    let [xmin, ymin, xmax, ymax] = bbox;
    xmin.abs() <= CRS84_MAX_ABS_X
        && xmax.abs() <= CRS84_MAX_ABS_X
        && ymin.abs() <= CRS84_MAX_ABS_Y
        && ymax.abs() <= CRS84_MAX_ABS_Y
}

fn parse_covering(bbox: &Value) -> Result<CoveringBbox> {
    let one = |k: &str| -> Result<FieldPath> {
        let arr = bbox
            .get(k)
            .and_then(Value::as_array)
            .ok_or_else(|| EngineError::GeoMetadata(format!("`covering.bbox.{k}` missing")))?;
        let segs: Vec<String> = arr
            .iter()
            .filter_map(Value::as_str)
            .map(str::to_string)
            .collect();
        if segs.is_empty() || segs.len() != arr.len() {
            return Err(EngineError::GeoMetadata(format!(
                "`covering.bbox.{k}` is not a path of strings"
            )));
        }
        Ok(FieldPath(segs))
    };
    Ok(CoveringBbox {
        xmin: one("xmin")?,
        ymin: one("ymin")?,
        xmax: one("xmax")?,
        ymax: one("ymax")?,
    })
}

/// `EPSG:2056` when the definition carries an authority id; otherwise an explicit marker.
///
/// Never derived from the CRS *name*. `docs/05`: two datasets labelled "CH1903+ / LV95" may carry
/// different definitions, so a name is not an identity. When there is no id, the identifier says so
/// and the full definition travels alongside it.
pub fn identifier_from_projjson(crs: &Value) -> String {
    match (
        crs.get("id")
            .and_then(|i| i.get("authority"))
            .and_then(Value::as_str),
        crs.get("id").and_then(|i| i.get("code")),
    ) {
        (Some(auth), Some(code)) => match code {
            Value::String(s) => format!("{auth}:{s}"),
            Value::Number(n) => format!("{auth}:{n}"),
            _ => crate::crs::DEFINITION_ONLY.to_string(),
        },
        _ => crate::crs::DEFINITION_ONLY.to_string(),
    }
}

/// Axis order **established from the file's own definition**, or a typed refusal.
///
/// ADR-010 rule 1 wants the envelope to name the space it carries. A hardcoded `easting,northing`
/// would satisfy the letter and record nothing, so the order is read out of the PROJJSON
/// coordinate system — and when the definition does not contain one, the dataset is refused rather
/// than tagged with a guess (`docs/05`: "the normalization performed is recorded").
pub fn axis_order_from_projjson(crs: &Value) -> Result<AxisOrder> {
    let axes = crs
        .get("coordinate_system")
        .and_then(|cs| cs.get("axis"))
        .and_then(Value::as_array)
        .ok_or_else(|| EngineError::AxisOrderUnestablished {
            detail: "PROJJSON carries no `coordinate_system.axis`".into(),
        })?;

    if axes.len() < 2 {
        return Err(EngineError::AxisOrderUnestablished {
            detail: format!("PROJJSON declares {} axis/axes", axes.len()),
        });
    }

    let dir = |i: usize| {
        axes[i]
            .get("direction")
            .and_then(Value::as_str)
            .unwrap_or("")
            .to_ascii_lowercase()
    };
    let name = |i: usize| {
        axes[i]
            .get("name")
            .and_then(Value::as_str)
            .unwrap_or("")
            .to_ascii_lowercase()
    };

    let geographic = name(0).contains("longitude")
        || name(0).contains("latitude")
        || name(1).contains("longitude")
        || name(1).contains("latitude");

    match (dir(0).as_str(), dir(1).as_str()) {
        ("east", "north") => Ok(if geographic {
            AxisOrder::LongitudeLatitude
        } else {
            AxisOrder::EastingNorthing
        }),
        ("north", "east") => Ok(if geographic {
            AxisOrder::LatitudeLongitude
        } else {
            AxisOrder::NorthingEasting
        }),
        (a, b) => Err(EngineError::AxisOrderUnestablished {
            detail: format!("axis directions ({a}, {b}) are not a planar east/north pair"),
        }),
    }
}

/// The coordinate unit recorded for one admission, from whichever of §14's **two** sources that
/// admission actually has — and from nothing else.
///
/// **The recorded provenance class decides which, and the identifier is consulted in neither
/// branch.** An admission whose CRS came from the pinned absent-key rule (`crs:format-default`,
/// R-C2) has no definition at all, and takes the unit from that rule: the rule's own default names
/// OGC:CRS84, whose axes are longitude and latitude in degrees, so the record is `degree` on both
/// axes with the source `unit:format-rule` (`ADMISSION-PREREGISTRATION.md` §14 item V — the human's
/// ruling of 2026-09-11, DECISIONS-PENDING entry 81 = "(b)"). Every other admission — the file's own
/// declaration, a caller's assertion — reads [`coordinate_unit_from_definition`] and records
/// `unit:definition`.
///
/// **No definition is invented for the rule branch.** The value below is the rule's statement about
/// the CRS it named, not PROJJSON this engine wrote: `format_semantics`' R-C2 arm still passes no
/// definition on, `declared_axis_order` stays absent, and nothing claims a definition was read.
/// Taking the unit from the identifier string instead would be the name-string comparison `docs/05`
/// forbids and ADR-013 Amendment 1, item 2 names.
pub fn coordinate_unit_for_admission(
    crs_provenance: CrsProvenance,
    definition_json: Option<&str>,
) -> (CoordinateUnit, Option<CoordinateUnitSource>) {
    match crs_provenance {
        CrsProvenance::FormatDefault => {
            debug_assert!(
                definition_json.is_none(),
                "the absent-key rule supplies a CRS and no definition; one appearing here would \
                 mean the rule branch was reached by an admission it does not describe"
            );
            (
                CoordinateUnit::Degree,
                Some(CoordinateUnitSource::FormatRule),
            )
        }
        CrsProvenance::Declared | CrsProvenance::Asserted => {
            coordinate_unit_from_definition(definition_json)
        }
    }
}

/// The coordinate unit of an admitted CRS, read from **the definition that was admitted** — the
/// file's own, or a caller's assertion — and `Unestablished` where there is none.
///
/// The second value is the source fact: `Some(Definition)` exactly when a definition was there to
/// read, whatever the read established. Called with `None` it records `unestablished` with no
/// source at all, which is the honest record for an admission that had neither a definition nor a
/// format rule; the rule branch is [`coordinate_unit_for_admission`]'s and is never reached from
/// here, so nothing in this function can record a unit it did not read.
pub fn coordinate_unit_from_definition(
    definition_json: Option<&str>,
) -> (CoordinateUnit, Option<CoordinateUnitSource>) {
    let Some(text) = definition_json else {
        return (CoordinateUnit::Unestablished, None);
    };
    let Ok(value) = serde_json::from_str::<Value>(text) else {
        // A definition that does not parse is one nothing can be read from. It is not silently a
        // degree: the record says `unestablished`, and the source says a definition was there.
        return (
            CoordinateUnit::Unestablished,
            Some(CoordinateUnitSource::Definition),
        );
    };
    (
        coordinate_unit_from_projjson(&value),
        Some(CoordinateUnitSource::Definition),
    )
}

/// The unit declared on `coordinate_system.axis[0]` and `coordinate_system.axis[1]`, and on nothing
/// else — `ADMISSION-PREREGISTRATION.md` §14 item I, in code.
///
/// **The three places it must not read from, and why they are traps rather than alternatives.**
/// EPSG:2056's own definition (`engine/src/crs-catalog.json:8`,
/// `engine/tests/data/epsg2056.projjson`) declares `"unit": "degree"` on four of its
/// `conversion.parameters` and on both axes of its `base_crs` (six occurrences), while the CRS it defines has
/// `metre` axes — so a reader consulting either would call a projected metre CRS a degrees
/// instance. The `id` is the third: `docs/05` decides CRS identity by comparing definitions and
/// never by name-string comparison, and a unit taken from `EPSG:2056` or `OGC:CRS84` would be
/// exactly that comparison (ADR-013 Amendment 1, item 2).
///
/// **Both forms PROJJSON writes are read, by `name`.** `"unit": "degree"` and
/// `"unit": { "type": "AngularUnit", "name": "degree", "conversion_factor": … }` are the same
/// declaration written two ways; a conversion factor is a number this function does not read, and
/// no arithmetic is performed on anything here.
///
/// Disagreeing axes, a missing member, a form carrying no name, or fewer than two axes all record
/// [`CoordinateUnit::Unestablished`] — never a default.
pub fn coordinate_unit_from_projjson(crs: &Value) -> CoordinateUnit {
    let Some(axes) = crs
        .get("coordinate_system")
        .and_then(|cs| cs.get("axis"))
        .and_then(Value::as_array)
    else {
        return CoordinateUnit::Unestablished;
    };
    if axes.len() < 2 {
        return CoordinateUnit::Unestablished;
    }
    match (axis_unit_name(&axes[0]), axis_unit_name(&axes[1])) {
        (Some(x), Some(y)) if x == y => CoordinateUnit::from_name(x),
        // Two axes in different units are two facts, and this record carries one value. The
        // disagreement is recorded as "not established" rather than resolved by preferring an axis.
        _ => CoordinateUnit::Unestablished,
    }
}

/// One axis's declared unit name, in either of PROJJSON's two forms. `None` where the member is
/// absent or carries no name.
fn axis_unit_name(axis: &Value) -> Option<String> {
    match axis.get("unit")? {
        Value::String(name) => Some(name.clone()),
        Value::Object(unit) => unit.get("name").and_then(Value::as_str).map(str::to_string),
        _ => None,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    const LV95: &str = include_str!("../tests/data/epsg2056.projjson");

    fn geo_doc(crs_fragment: &str) -> String {
        format!(
            r#"{{"version":"1.1.0","primary_column":"geometry","columns":{{"geometry":{{
                 "encoding":"WKB","geometry_types":["Polygon"]{crs_fragment},
                 "covering":{{"bbox":{{"xmin":["bbox","xmin"],"ymin":["bbox","ymin"],
                                       "xmax":["bbox","xmax"],"ymax":["bbox","ymax"]}}}}}}}}}}"#
        )
    }

    #[test]
    fn a_declared_crs_yields_identifier_definition_and_axis_order() {
        let doc = geo_doc(&format!(",\"crs\":{LV95}"));
        let m = GeoMeta::parse(&doc).unwrap();
        let (id, def, axis) = m.declared_crs.unwrap();
        assert_eq!(id, "EPSG:2056");
        assert!(def.unwrap().contains("coordinate_system"));
        assert_eq!(axis, AxisOrder::EastingNorthing);
        assert_eq!(m.encoding, "WKB");
    }

    #[test]
    fn an_absent_crs_key_is_not_a_declaration() {
        // The parse records no declaration for an absent key. The format's default is applied at
        // admission under a pinned version: see the module comment.
        let m = GeoMeta::parse(&geo_doc("")).unwrap();
        assert!(m.declared_crs.is_none());
    }

    #[test]
    fn an_explicit_null_crs_is_not_a_declaration_either() {
        let m = GeoMeta::parse(&geo_doc(",\"crs\":null")).unwrap();
        assert!(m.declared_crs.is_none());
    }

    #[test]
    fn a_definition_without_a_coordinate_system_is_refused_not_guessed() {
        let doc = geo_doc(
            r#","crs":{"type":"ProjectedCRS","name":"CH1903+ / LV95","id":{"authority":"EPSG","code":2056}}"#,
        );
        let e = GeoMeta::parse(&doc).unwrap_err();
        assert!(matches!(e, EngineError::AxisOrderUnestablished { .. }));
    }

    #[test]
    fn a_definition_without_an_id_is_not_identified_by_its_name() {
        let doc = geo_doc(
            r#","crs":{"type":"ProjectedCRS","name":"CH1903+ / LV95","coordinate_system":{"axis":[
                 {"name":"Easting","abbreviation":"E","direction":"east"},
                 {"name":"Northing","abbreviation":"N","direction":"north"}]}}"#,
        );
        let m = GeoMeta::parse(&doc).unwrap();
        let (id, _, _) = m.declared_crs.unwrap();
        assert_eq!(id, "(definition-only)");
    }

    #[test]
    fn latitude_first_geographic_axes_are_established_as_such() {
        let doc = geo_doc(
            r#","crs":{"type":"GeographicCRS","name":"WGS 84","coordinate_system":{"axis":[
                 {"name":"Geodetic latitude","abbreviation":"Lat","direction":"north"},
                 {"name":"Geodetic longitude","abbreviation":"Lon","direction":"east"}]},
                 "id":{"authority":"EPSG","code":4326}}"#,
        );
        let m = GeoMeta::parse(&doc).unwrap();
        let (_, _, axis) = m.declared_crs.unwrap();
        assert_eq!(axis, AxisOrder::LatitudeLongitude);
        assert!(
            !axis.is_x_first(),
            "the EPSG:4326 trap must not read as x-first"
        );
    }

    // ---- the coordinate unit: read from the axes, never from anything else ------------------

    #[test]
    fn the_unit_comes_from_the_coordinate_system_axes_in_either_form() {
        let string_form = serde_json::json!({
            "coordinate_system": {"axis": [
                {"direction": "east", "unit": "degree"},
                {"direction": "north", "unit": "degree"}]}
        });
        let object_form = serde_json::json!({
            "coordinate_system": {"axis": [
                {"direction": "east", "unit": {"type": "AngularUnit", "name": "degree"}},
                {"direction": "north", "unit": {"type": "AngularUnit", "name": "degree"}}]}
        });
        assert_eq!(
            coordinate_unit_from_projjson(&string_form),
            CoordinateUnit::Degree
        );
        assert_eq!(
            coordinate_unit_from_projjson(&object_form),
            CoordinateUnit::Degree
        );
    }

    #[test]
    fn epsg2056s_conversion_parameters_and_base_crs_are_not_a_unit_source() {
        let lv95: Value = serde_json::from_str(LV95).unwrap();
        assert!(
            LV95.contains("\"unit\": \"degree\""),
            "the fixture must still carry the degree units this test exists for"
        );
        assert_eq!(
            coordinate_unit_from_projjson(&lv95),
            CoordinateUnit::Metre,
            "EPSG:2056 declares degrees on its conversion parameters and on its base CRS's axes, \
             and metres on its own; only the last of the three is the coordinate unit"
        );
    }

    #[test]
    fn disagreeing_a_missing_member_and_an_unreadable_form_all_record_unestablished() {
        let disagreeing = serde_json::json!({
            "coordinate_system": {"axis": [{"unit": "degree"}, {"unit": "metre"}]}
        });
        let missing = serde_json::json!({
            "coordinate_system": {"axis": [{"direction": "east"}, {"direction": "north"}]}
        });
        let unreadable = serde_json::json!({
            "coordinate_system": {"axis": [{"unit": 1}, {"unit": 1}]}
        });
        let one_axis = serde_json::json!({"coordinate_system": {"axis": [{"unit": "degree"}]}});
        let no_cs = serde_json::json!({"id": {"authority": "OGC", "code": "CRS84"}});
        for case in [disagreeing, missing, unreadable, one_axis, no_cs] {
            assert_eq!(
                coordinate_unit_from_projjson(&case),
                CoordinateUnit::Unestablished
            );
        }
    }

    #[test]
    fn a_name_that_is_neither_degree_nor_metre_is_recorded_exactly_as_read() {
        let other = serde_json::json!({
            "coordinate_system": {"axis": [
                {"unit": "US survey foot"}, {"unit": "US survey foot"}]}
        });
        let unit = coordinate_unit_from_projjson(&other);
        assert_eq!(unit, CoordinateUnit::Named("US survey foot".to_string()));
        assert_eq!(unit.as_str(), "US survey foot");
    }

    #[test]
    fn no_definition_records_unestablished_with_no_source_at_all() {
        assert_eq!(
            coordinate_unit_from_definition(None),
            (CoordinateUnit::Unestablished, None),
            "the definition branch invents nothing when there is no definition; the rule branch is \
             `coordinate_unit_for_admission`'s and is not reached from here (§14 items I and V)"
        );
        assert_eq!(
            coordinate_unit_from_definition(Some("{not json")),
            (
                CoordinateUnit::Unestablished,
                Some(CoordinateUnitSource::Definition)
            ),
            "a definition was there to read; nothing was established from it"
        );
    }

    /// The two sources at the pure-function level: the provenance class picks the branch, and the
    /// rule branch names itself (§14 item V; DECISIONS-PENDING entry 81 = "(b)", 2026-09-11).
    #[test]
    fn the_provenance_class_decides_which_source_supplies_the_unit() {
        assert_eq!(
            coordinate_unit_for_admission(CrsProvenance::FormatDefault, None),
            (
                CoordinateUnit::Degree,
                Some(CoordinateUnitSource::FormatRule)
            ),
            "the pinned absent-key rule names OGC:CRS84 — longitude and latitude in degrees — and \
             the record says the rule is where that came from"
        );
        assert_eq!(
            coordinate_unit_for_admission(CrsProvenance::Declared, Some(LV95)),
            (
                CoordinateUnit::Metre,
                Some(CoordinateUnitSource::Definition)
            ),
            "a declared definition is read, and its own axes are what is recorded"
        );
        assert_eq!(
            coordinate_unit_for_admission(CrsProvenance::Asserted, None),
            (CoordinateUnit::Unestablished, None),
            "an assertion without a definition has neither source; no rule governs an assertion"
        );
    }

    #[test]
    fn covering_paths_render_as_quoted_sql_identifiers() {
        let m = GeoMeta::parse(&geo_doc(&format!(",\"crs\":{LV95}"))).unwrap();
        let c = m.covering.unwrap();
        assert_eq!(c.xmin.to_sql(), "\"bbox\".\"xmin\"");
        assert_eq!(FieldPath(vec!["we\"ird".into()]).to_sql(), "\"we\"\"ird\"");
    }

    /// The `geo` text of a file whose geometry column holds `crs_members` inside its `crs` object.
    fn walk_doc(crs_members: &str) -> String {
        format!(
            r#"{{"version":"1.1.0","primary_column":"geometry","columns":{{"geometry":{{"encoding":"WKB","crs":{{{crs_members}}}}}}}}}"#
        )
    }

    fn walk(text: &str) -> String {
        match check_repeated_members(text, Some("geometry")) {
            Ok(()) => "no repeat".to_string(),
            Err(e) => e.to_string(),
        }
    }

    fn repeat_of(path: &str) -> String {
        repeated_member(path).to_string()
    }

    /// **U1.** Quotes, backslashes, brackets and commas inside strings, surrogate pairs,
    /// exponents, empty containers and every white space: no repeat is found, and a repeat placed
    /// after them is, by its path.
    ///
    /// Mutation M18: a backslash in a string does not skip the next byte. Expected failure: this
    /// test fails at the first string that holds an escaped quote.
    /// Recorded at 7e042390b: M18 applied, this test failed.
    #[test]
    fn the_walk_reads_every_form_json_allows() {
        let members = r#"§"a"§:§"q\"b\\"§,§"b"§:§[§]§,"c":{},"d":"{[,]}","e":1.5E+3,"f":-0,"g":"\ud83d\ude00 é","h":[1e2,true,false,null,[],{}],"i\"j":2§"#
            .replace('§', " \t\r\n");
        assert_eq!(walk(&walk_doc(&members)), "no repeat");
        let later = |tail: &str| walk(&walk_doc(&format!("{members},{tail}")));
        assert_eq!(later(r#""a":3"#), repeat_of("columns.geometry.crs.a"));
        assert_eq!(later(r#""i\"j":3"#), repeat_of("columns.geometry.crs.i\"j"));
    }

    /// **U2.** Lists nested to the deepest text `serde_json` accepts, inside `crs`, and an object of
    /// 100,000 members whose last repeats the first: each is walked to the end, and the repeat after
    /// them is found.
    ///
    /// Mutation M21: the walk returns S-4 below a depth of 64. Expected failure: this test fails at
    /// the deepest list, which is then refused as unreadable.
    /// Recorded at 43d732556: M21 applied, this test failed.
    #[test]
    fn the_walk_reads_the_deepest_and_a_very_wide_text() {
        let deep = |levels: usize| format!("{}{}", "[".repeat(levels), "]".repeat(levels));
        let at_most = walk_doc(&format!(r#""a":{}"#, deep(123)));
        assert!(serde_json::from_str::<Value>(&at_most).is_ok());
        assert_eq!(walk(&at_most), "no repeat");
        let repeated = walk_doc(&format!(r#""a":{},"a":1"#, deep(123)));
        assert_eq!(walk(&repeated), repeat_of("columns.geometry.crs.a"));
        let wide = (0..100_000)
            .map(|i| format!(r#""k{i}":0"#))
            .collect::<Vec<_>>()
            .join(",");
        assert_eq!(walk(&walk_doc(&format!(r#"{wide},"k0":0"#))), "no repeat");
        assert_eq!(
            walk(&walk_doc(&format!(r#"{wide},"k0":1"#))),
            repeat_of("columns.geometry.crs.k0")
        );
    }

    /// **U3.** Text that is not JSON, with no repeat before the fault: a cut, a name that is not
    /// text, a missing colon, a missing comma, a bracket where a comma stands. Each is
    /// `InternalInconsistency` with S-4 and the byte's place, and none panics, whichever byte the
    /// text is cut at. A fault inside a number or a word is not the walk's to find.
    ///
    /// Mutation M19: an unexpected byte ends the walk as if all were read. Expected failure: this
    /// test fails at the first fault that ends the walk.
    /// Recorded at 7e042390b: M19 applied, this test failed (M18 too).
    #[test]
    fn the_walk_answers_text_that_is_not_json_with_an_error() {
        // `§` stands before the byte that is not expected; it is not part of the text.
        let faults = [
            r#"{"version":"1.1.0",§"#,
            r#"{"version":"1.1.0§"#,
            r#"{"version" §"1.1.0"}"#,
            r#"{"a"§,"b":1}"#,
            r#"{"version":"1.1.0" §"primary_column":"x"}"#,
            r#"{"version":"1.1.0"§]"#,
            r#"{"version":"1.1.0","columns":{"geometry":{"crs":{"a":1 §"b":2}}}}"#,
        ];
        for fault in faults {
            let n = fault.find('§').unwrap();
            let text = fault.replace('§', "");
            let want = unreadable(n).to_string();
            let primary = Some("geometry");
            let got = check_repeated_members(&text, primary).map(|_| "read".to_string());
            assert_eq!(got.unwrap_err().to_string(), want, "{text}");
        }
        let doc = walk_doc(r#""a":"é\"","b":[1,{"c":null}]"#);
        for cut in (1..doc.len()).filter(|k| doc.is_char_boundary(*k)) {
            let got = check_repeated_members(&doc[..cut], Some("geometry"));
            assert!(got.is_err(), "cut at {cut}");
        }
        assert!(check_repeated_members(&doc, Some("geometry")).is_ok());
    }
}
