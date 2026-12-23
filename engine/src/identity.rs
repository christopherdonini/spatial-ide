// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! Stable feature identity, and the admission policy for a source that carries it under another
//! name — **ADR-016** (Accepted, with its Amendment 1).
//!
//! ADR-010 rule 2 resolves picking through `GPU ordinal → stable feature ID → authoritative f64`.
//! A native `id` column satisfies that with no transform between file bytes and wire. A *mapping*
//! adds obligations that are not free, and this module exists to make them structural rather than
//! remembered:
//!
//! - the mapping is **declared**, never inferred (ADR-016 §3);
//! - it is **deterministic and value-preserving**, which is what keeps identity orthogonal to
//!   ADR-005's grades **by construction** rather than by assertion (§4);
//! - uniqueness is verified over the **mapped** values (§5) — distinctness of the source column
//!   proves nothing about what the engine emits;
//! - the envelope records **what was checked**, never a bare "unique" (§6).
//!
//! What this does *not* establish is stated in ADR-016's Context and is not restated as reassurance
//! here: identity is a function of (file, declared mapping), and nothing in this slice pins a file
//! revision, so two opens agreeing is a property of an immutable source rather than one the engine
//! established.

use crate::error::{EngineError, Result};

/// Where the engine's identity came from.
///
/// The `crs_source` precedent (ADR-015 §3), applied to identity: a caller's declaration and a file
/// fact stay distinguishable all the way onto the wire. **The basis is `docs/11`** — "the
/// ID-assignment policy is per dataset and recorded in metadata" — and `docs/01` principle 8, *not*
/// ADR-010 rule 1, whose tag-on-envelope clause is about coordinate space (ADR-016 §6).
#[derive(Clone, Debug, PartialEq, Eq)]
pub enum IdSource {
    /// The file's own `id` column, read with no transform.
    File,
    /// A caller-declared mapping from a named source column.
    Mapped {
        column: String,
        by: String,
        at: String,
    },
    /// **The session tier** — the third identity class (R-I3,
    /// `engine/ADMISSION-PREREGISTRATION.md` §2d; ADR-016 Amendment 1, item 1).
    ///
    /// Reached when neither a native `id` column nor a caller declaration yields an admissible
    /// identity on a **single-file** source. Identity is the pair (dataset-session generation,
    /// [`FILE_ROW_NUMBER_COLUMN`]) and the ordinal has no meaning outside the generation it was
    /// read under — which is why this variant carries no value of its own: the generation is
    /// **kernel and client state**, minted per open, never persisted, never published, and never on
    /// the wire (§13 D; block-on-sight A2).
    ///
    /// **No whole-file read, no content hash, no uniqueness scan** happens to reach it (boundary
    /// 6). What makes the ordinals distinct within one generation is where they come from, not a
    /// scan — see [`IdUniqueness::ByConstructionWithinGeneration`].
    SessionOrdinal,
}

/// DuckDB's physical file-row ordinal on the `read_parquet` path.
///
/// **Verified available against the vendored crate before any session-ordinal code was written**
/// (`ADMISSION-PREREGISTRATION.md` §13 F's escalation gate) — see
/// `engine/tests/session_identity.rs::the_vendored_duckdb_exposes_file_row_number_on_read_parquet`,
/// which is the standing form of that probe rather than a note about one.
///
/// **That this ordinal is physical rather than scan-ordered is the assumption the session tier
/// rests on** (ADR-016 Amendment 1, item 1: verified against the corpus, never assumed). **The engine
/// performs no such check at open**, and this const claims nothing about one: the evidence is a
/// test's own local helper — the `pairs` closure at `engine/tests/session_identity.rs:136-142`,
/// inside `the_ordinal_stays_attached_to_its_row_under_a_reordered_scan_on_this_fixture`
/// (`engine/tests/session_identity.rs:126-159`), which asserts the property on one written fixture
/// and nothing beyond that file. A
/// prose cite, not an intra-doc link: a test is not part of this crate's public item tree, and the
/// `pub fn` this sentence used to link to (`dataset::ordinal_is_physical_not_scan_ordered`) was
/// deleted under the caller rule — it had no product caller and, because it ran two queries, the
/// instrument-accessor exemption did not cover it (Amendment 4 (iii)). The corpus-wide form runs at
/// **P4** and nothing here claims its result in advance.
///
/// The name is the row position only in a file with no top-level column of that name in any ASCII
/// letter case; the open checks it (`dataset::own_row_number_column`).
pub const FILE_ROW_NUMBER_COLUMN: &str = "file_row_number";

impl IdSource {
    /// The envelope value. `mapped:` carries the column, because a consumer handed two identity
    /// spaces over the same bytes can only tell them apart by which column produced them.
    pub fn as_envelope_value(&self) -> String {
        match self {
            Self::File => format!("file:{}", crate::envelope::ID_COLUMN),
            Self::Mapped { column, .. } => format!("mapped:{column}"),
            // Deliberately names the ordinal's origin and not a generation: the value that
            // namespaces it is not the engine's to carry (§13 D).
            Self::SessionOrdinal => format!("session-ordinal:{FILE_ROW_NUMBER_COLUMN}"),
        }
    }

    pub fn source_column(&self) -> &str {
        match self {
            Self::File => crate::envelope::ID_COLUMN,
            Self::Mapped { column, .. } => column,
            Self::SessionOrdinal => FILE_ROW_NUMBER_COLUMN,
        }
    }

    /// Whether this identity is the session tier. Asked by the sites that must behave differently
    /// for it — the statement `describe` carries (`kernel/src/skp.rs`) and the publish preflight,
    /// which refuses a dataset of this tier — so that neither has to re-derive the class from a
    /// string.
    pub fn is_session_ordinal(&self) -> bool {
        matches!(self, Self::SessionOrdinal)
    }
}

/// What was actually checked about uniqueness — **never the bare word "unique"**.
///
/// ADR-015 §5's `axis_normalization = none-performed` discipline applied here: the record says what
/// was done, not what is hoped. A consumer that cannot tell a verified identity from an unverified
/// one is in exactly the position ADR-016's Context describes.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum IdUniqueness {
    /// Every value in the column was counted, at open, over the whole file.
    VerifiedAtOpenFullFile,
    /// Declared by the caller and **not** checked. Reachable only by explicit opt-out.
    DeclaredNotVerified,
    /// **A third what-was-checked value, from ADR-016 Amendment 1, item 1** — the ADR's §6 lists
    /// two, and that amendment (Accepted) adds this one. It is emitted because this cut implements
    /// the tier: the ordinals are
    /// distinct within one dataset-session generation **because of where they come from**, not
    /// because anything counted them.
    ///
    /// §5's full-column uniqueness scan does **not** run on this path and this value must never be
    /// reported as though it had. It says what the basis is and no more: the bare word "unique"
    /// appears nowhere here, and nothing about this value extends across two generations — no
    /// comparison of ordinals across generations is defined.
    ByConstructionWithinGeneration,
}

impl IdUniqueness {
    pub fn as_str(self) -> &'static str {
        match self {
            Self::VerifiedAtOpenFullFile => "verified-at-open-full-file",
            Self::DeclaredNotVerified => "declared-not-verified",
            Self::ByConstructionWithinGeneration => "by-construction-within-generation",
        }
    }
}

/// The statement `describe` carries beside `identity.class` for a session-tier dataset.
///
/// One constant, so the shell reads these bytes over the wire rather than retyping them (the P2
/// architect's rule for the equirectangular sentence, applied to this sentence for the same
/// reason). It states what the identity is, what it is not, and what ends it — and it makes **no
/// snapshot claim** (A1): it says the identity does not outlive the open, never that the open reads
/// one snapshot.
pub const SESSION_IDENTITY_STATEMENT: &str =
    "this dataset has no admissible identity column, so features are identified for this session \
     only, by their position in the file. The identity does not survive this open, a reopen, or a \
     change to the source, and it is never saved or published. Declare an identity column to get \
     an identity that does.";

/// A caller's declaration that a named column carries this dataset's feature identity.
///
/// **Never inferred.** Guessing "this column looks like an id" from a name, a type or a cardinality
/// is the data doctor's *proposal* territory (`docs/05`: detect → propose → preview → apply, with
/// confidence scores) and is Alpha work. ADR-016 is its floor: the data doctor may propose an
/// identity column with a preview; it may never silently supply one.
#[derive(Clone, Debug)]
pub struct IdentityDeclaration {
    /// The source column to read identity from.
    pub column: String,
    /// Who declared it, and when. Same shape as `CrsAssertion`'s, for the same reason: a claim
    /// carries its claimant.
    pub by: String,
    pub at: String,
    /// Skip the uniqueness scan. **Opt-out, and it is recorded as such on every batch envelope** —
    /// a caller may take responsibility for a fact, but not hide that it did.
    pub skip_uniqueness_check: bool,
}

impl IdentityDeclaration {
    pub fn new(column: impl Into<String>, by: impl Into<String>, at: impl Into<String>) -> Self {
        Self {
            column: column.into(),
            by: by.into(),
            at: at.into(),
            skip_uniqueness_check: false,
        }
    }
}

/// The admitted identity: where it came from, and what was verified about it.
#[derive(Clone, Debug)]
pub struct DatasetIdentity {
    source: IdSource,
    uniqueness: IdUniqueness,
    /// Rows the uniqueness check counted. `None` when it did not run.
    verified_rows: Option<u64>,
    /// Largest value observed, when the check ran.
    ///
    /// Recorded because **width is part of the contract** (ADR-016 §7): a JS consumer reading ids
    /// as `BigUint64Array` is correct only while values stay below 2⁵³, and an unhandled BigInt is
    /// the M4 root cause behind ADR-010 rule 7. The engine carries u64 exactly; this lets a
    /// consumer see, from the envelope, whether narrowing would have been lossy — instead of
    /// finding out per value.
    max_value: Option<u64>,
    /// The file's integer columns of every width [`admit_column_type`] takes, reported on the
    /// **session tier** so an operator can still declare a mapping (R-I3's own sentence). Empty on
    /// the native and mapped paths, where the list is carried by the refusal instead. Unranked and
    /// unpreselected, as it is there. Left out: a name that holds a comma, a name nothing can
    /// address and, on an open made by the caller's choice (ADR-016, Amendment 3), the file's own
    /// `id` column.
    candidate_columns: Vec<String>,
    /// Whether this identity is the session tier **by the caller's choice** to set aside the file's
    /// own `id` column (ADR-016 Amendment 3), rather than because the file has no such column.
    /// Private: [`Self::set_aside_column`] is the only reader, and only
    /// [`Self::new_session_ordinal_set_aside`] sets it.
    set_aside_file_id: bool,
}

/// Values at or above this cannot survive a round trip through a JS `Number` (ADR-016 §7).
pub const JS_EXACT_INTEGER_LIMIT: u64 = 1 << 53;

impl DatasetIdentity {
    pub(crate) fn new(
        source: IdSource,
        uniqueness: IdUniqueness,
        verified_rows: Option<u64>,
        max_value: Option<u64>,
    ) -> Self {
        Self {
            source,
            uniqueness,
            verified_rows,
            max_value,
            candidate_columns: Vec::new(),
            set_aside_file_id: false,
        }
    }

    /// The session tier's identity — **R-I3**.
    ///
    /// `verified_rows` and `max_value` are `None` and that is the honest answer, not a gap: no scan
    /// ran, so nothing was counted and no extreme value was observed. In particular
    /// [`Self::js_exact`] stays `None` — the session tier establishes no width fact, and defaulting
    /// it to `true` would claim one (ADR-016 §7).
    pub(crate) fn new_session_ordinal(candidate_columns: Vec<String>) -> Self {
        Self {
            source: IdSource::SessionOrdinal,
            uniqueness: IdUniqueness::ByConstructionWithinGeneration,
            verified_rows: None,
            max_value: None,
            candidate_columns,
            set_aside_file_id: false,
        }
    }

    /// The session tier's identity **by the caller's choice** to set aside the file's own `id`
    /// column — ADR-016 Amendment 3.
    ///
    /// Everything [`Self::new_session_ordinal`] says holds unchanged (the same source, the same
    /// uniqueness basis, no count and no extreme value, the same statement: Decision 3), and the
    /// set-aside is recorded beside it so that `describe` can say the user chose row position.
    /// The one caller is `dataset::set_aside_outcome`.
    pub(crate) fn new_session_ordinal_set_aside(candidate_columns: Vec<String>) -> Self {
        Self {
            set_aside_file_id: true,
            ..Self::new_session_ordinal(candidate_columns)
        }
    }

    /// The column the caller chose to set aside, which is always the file's own `id`: `Some("id")`
    /// on a session-tier open made by that choice, and `None` on every other open — a file with no
    /// `id` column included.
    ///
    /// **Its product callers**: the kernel's `describe_dataset`, which carries it as
    /// `describe.identity.set_aside_column`, and `predicate::identity_alias_ambiguity`, which
    /// refuses a predicate naming `id` on such an open as ambiguous.
    pub fn set_aside_column(&self) -> Option<&'static str> {
        self.set_aside_file_id.then_some(crate::envelope::ID_COLUMN)
    }

    /// Columns an operator could declare a mapping to, on the session tier. Empty elsewhere.
    ///
    /// R-I3 requires the ADR-016 candidate list to be *recorded* on a session-tier open, and that
    /// has to be true of the shipped build rather than of a test build, so it is not
    /// `cfg(test)`-gated. Since `skp/0.15` it has a product caller: the kernel's
    /// `describe_dataset` carries it as `describe.identity.candidate_columns` on the session tier
    /// (ADR-016, Amendment 2), from this accessor and no other function, in the order recorded
    /// here. The refusal carries the same list on the native and mapped paths; on an open made by
    /// the caller's choice (ADR-016, Amendment 3) this list leaves out the file's own `id` column,
    /// which the refusal's list may hold.
    ///
    /// **Its other callers**, named so the caller-grep can verify them:
    /// `engine/tests/session_identity.rs::a_single_file_keyless_source_admits_on_the_session_tier_and_records_its_basis`,
    /// `engine/tests/identity.rs::a_file_whose_key_is_not_called_id_admits_on_the_session_tier_until_a_mapping_is_declared`,
    /// `engine/tests/b1_projection_hostile_names.rs::a_native_id_with_u0000_opens_on_the_session_tier_with_no_nul_candidate`,
    /// and tests of `engine/tests/text_id_set_aside_session_tier.rs`.
    pub fn candidate_columns(&self) -> &[String] {
        &self.candidate_columns
    }

    pub fn source(&self) -> &IdSource {
        &self.source
    }
    pub fn uniqueness(&self) -> IdUniqueness {
        self.uniqueness
    }
    pub fn verified_rows(&self) -> Option<u64> {
        self.verified_rows
    }
    pub fn max_value(&self) -> Option<u64> {
        self.max_value
    }

    /// Whether every observed id survives a JS `Number` exactly. `None` when unverified — which is
    /// itself the answer a consumer needs, and is why it is not defaulted to `true`.
    pub fn js_exact(&self) -> Option<bool> {
        self.max_value.map(|m| m < JS_EXACT_INTEGER_LIMIT)
    }
}

/// The file's integer columns of every width [`admit_column_type`] below admits — `Int8`, `Int16`,
/// `Int32`, `Int64`, `UInt8`, `UInt16`, `UInt32` and `UInt64`, all read from one predicate,
/// [`is_admitted_integer_type`] — in schema order (NEXT-CUT.md P0, the admission-remediation cut's
/// declare-identity flow; ADR-016, Note 2026-11-26, widened it from the two 64-bit types from
/// `skp/0.15`).
///
/// Unranked and unpreselected: ADR-016 §3's "declared, never inferred" extends to this list
/// itself. It names candidates a remediation UI may offer a caller to choose among; it is never a
/// recommendation, a score, or a "looks like an id" guess (that inference is Alpha data-doctor
/// territory, `docs/05`).
///
/// **A column whose name contains a comma is omitted from this list** (SF6, reviewer gate,
/// admission-remediation cut). `kernel/src/skp.rs::error_of` carries this list on the wire as one
/// comma-joined `SkpError.fields.candidate_columns` string (`SkpError.fields` has no list shape),
/// and the shell splits that string back on `,` — a legal Parquet column literally named `a,b`
/// would render as two phantom candidates, `a` and `b`, neither of which exists. The omission is
/// scoped to *this offered list only*: such a column remains fully declarable, typed and checked
/// for uniqueness exactly like any other, by a caller who names it directly (free text, not picked
/// from this list) — see `admit_column_type` and `dataset::admit_identity`, neither of which
/// consults this function to decide whether a *declared* column is usable.
pub(crate) fn candidate_identity_columns(schema: &arrow::datatypes::SchemaRef) -> Vec<String> {
    schema
        .fields()
        .iter()
        .filter(|f| is_admitted_integer_type(f.data_type()))
        // **§10 Amendment 12, 12.1(d); test N-9.** A column that is not addressable — checked
        // through `addressability::not_addressable_for_field`, the one classifying function
        // (12.4 item 25), never a second U+0000 test of its own — is omitted for the same reason a
        // comma-carrying one already is: this list becomes `SkpError.fields.candidate_columns`, one
        // comma-joined string, and a name nothing can address is not a candidate a caller could
        // declare and have it work.
        .filter(|f| crate::addressability::not_addressable_for_field(f).is_none())
        .map(|f| f.name().clone())
        .filter(|name| !name.contains(','))
        .collect()
}

/// Whether `ty` is an integer width that identity admission takes: `UInt64`, `UInt32`, `UInt16`,
/// `UInt8`, `Int64`, `Int32`, `Int16` or `Int8`. Widening any of them into `u64` is exact; a signed
/// column's *values* are checked when they are read.
///
/// **The one list of admitted types.** Its two callers are [`candidate_identity_columns`], which
/// offers a column, and the admitting arm of [`admit_column_type`], which accepts one, so that
/// what is offered and what is accepted cannot drift apart again (ADR-016 §4 with the Note 2026-11-26). It is
/// private to this module on purpose: nothing outside it asks what types are admitted.
fn is_admitted_integer_type(ty: &arrow::datatypes::DataType) -> bool {
    use arrow::datatypes::DataType as D;
    matches!(
        ty,
        D::UInt64 | D::UInt32 | D::UInt16 | D::UInt8 | D::Int64 | D::Int32 | D::Int16 | D::Int8
    )
}

/// The SQL type of a candidate identity column, classified by whether reading it into `u64`
/// **preserves the value**.
///
/// This is the whole of ADR-016 §4's "value-preserving" test, and it is deliberately a short list.
/// Anything that would require a hash, a dictionary index, or a scan-order ordinal is refused: those
/// are synthesized ordinals wearing a mapping's clothes, and §2 already refuses synthesized
/// ordinals — a mapping may not readmit them under another name.
pub(crate) fn admit_column_type(
    column: &str,
    ty: &arrow::datatypes::DataType,
    schema: &arrow::datatypes::SchemaRef,
    source: &IdSource,
) -> Result<()> {
    match ty {
        // Widening into u64 is exact. A signed type is admitted here and its *values* are checked
        // when they are read — a negative id is refused there, not assumed absent here. The set is
        // `is_admitted_integer_type`'s, the list `candidate_identity_columns` offers from.
        ty if is_admitted_integer_type(ty) => Ok(()),
        other => Err(EngineError::IdentityUnusable {
            column: column.to_string(),
            detail: format!(
                "type is {other}; identity must be an integer that widens into u64 without \
                 transformation. A hash, a dictionary index or a row ordinal is not a mapping: it \
                 gives no stable identity"
            ),
            candidate_columns: candidate_identity_columns(schema),
            identity_source: source.as_envelope_value(),
        }),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use arrow::datatypes::DataType as D;

    fn schema_with(name: &str, ty: D) -> arrow::datatypes::SchemaRef {
        std::sync::Arc::new(arrow::datatypes::Schema::new(vec![
            arrow::datatypes::Field::new(name, ty, true),
        ]))
    }

    /// All eight integer widths are admitted, and four types that would need a transform to reach a
    /// `u64` are refused.
    ///
    /// RECORDED MUTATION (observed at `8cce80cade922cfbec62d8de6064f76fd1cab488`, on the uncommitted
    /// tree): `D::Int8` removed from the admitting arm of `admit_column_type`. Observed outcome:
    /// this test fails by name at the admitted-list assertion (`Int8 should widen exactly`).
    #[test]
    fn only_value_preserving_integer_types_are_admitted() {
        for ty in [
            D::UInt64,
            D::Int64,
            D::UInt32,
            D::Int32,
            D::Int16,
            D::UInt8,
            D::Int8,
            D::UInt16,
        ] {
            let schema = schema_with("k", ty.clone());
            assert!(
                admit_column_type("k", &ty, &schema, &IdSource::File).is_ok(),
                "{ty} should widen exactly"
            );
        }
        // Each of these would need a transform to become a u64, and a transform is where
        // collisions and scan-order dependence enter.
        for ty in [D::Utf8, D::Float64, D::Binary, D::Boolean] {
            let schema = schema_with("k", ty.clone());
            assert!(
                admit_column_type("k", &ty, &schema, &IdSource::File).is_err(),
                "{ty} must be refused"
            );
        }
    }

    // Mutation M-W1: the candidate filter back to Int64|UInt64. Expected failure: the list assertion, ["big_signed","big_unsigned"].
    #[test]
    fn the_candidate_list_is_every_admitted_integer_column_in_schema_order_unranked() {
        use arrow::datatypes::Field;
        let schema = std::sync::Arc::new(arrow::datatypes::Schema::new(vec![
            Field::new("name", D::Utf8, true),
            Field::new("big_signed", D::Int64, false),
            Field::new("small_signed", D::Int32, false),
            Field::new("big_unsigned", D::UInt64, false),
            Field::new("geometry", D::Binary, false),
        ]));
        assert_eq!(
            candidate_identity_columns(&schema),
            vec![
                "big_signed".to_string(),
                "small_signed".to_string(),
                "big_unsigned".to_string()
            ],
            "schema order across all widths — no grouping by width, no alphabetical order, no ranking"
        );
    }

    /// The candidate list and the type check admit exactly the same types, and the list keeps
    /// schema order across all eight widths. (i) One-field schemas: the list names `k` exactly when
    /// `admit_column_type` accepts its type, and that holds for exactly eight types. (ii) One schema
    /// in a deliberately scrambled order.
    // Mutation M-W1 fails it at (i); Mutation M-W2: the candidate filter without UInt8. Expected failure: (i).
    #[test]
    fn the_candidate_list_and_the_type_check_admit_exactly_the_same_types() {
        use arrow::datatypes::Field;
        let integers = [
            D::UInt64,
            D::UInt32,
            D::UInt16,
            D::UInt8,
            D::Int64,
            D::Int32,
            D::Int16,
            D::Int8,
        ];
        let others = [
            D::Utf8,
            D::Float64,
            D::Binary,
            D::Boolean,
            D::Date32,
            D::Decimal128(38, 0),
        ];
        let mut admitted = 0;
        for ty in integers.iter().chain(others.iter()) {
            let schema = schema_with("k", ty.clone());
            let listed = candidate_identity_columns(&schema) == vec!["k".to_string()];
            let checked = admit_column_type("k", ty, &schema, &IdSource::File).is_ok();
            assert_eq!(
                listed, checked,
                "{ty}: the list and the type check must agree (listed {listed}, admitted {checked})"
            );
            if checked {
                admitted += 1;
            }
        }
        assert_eq!(admitted, 8, "exactly the eight integer widths are admitted");

        let schema = std::sync::Arc::new(arrow::datatypes::Schema::new(vec![
            Field::new("u8", D::UInt8, false),
            Field::new("i64", D::Int64, false),
            Field::new("i16", D::Int16, false),
            Field::new("u32", D::UInt32, false),
            Field::new("name", D::Utf8, true),
            Field::new("i8", D::Int8, false),
            Field::new("u64", D::UInt64, false),
            Field::new("i32", D::Int32, false),
            Field::new("u16", D::UInt16, false),
        ]));
        assert_eq!(
            candidate_identity_columns(&schema),
            ["u8", "i64", "i16", "u32", "i8", "u64", "i32", "u16"]
                .map(String::from)
                .to_vec(),
            "every admitted width, in schema order"
        );
    }

    #[test]
    fn a_comma_bearing_column_is_omitted_from_candidates_but_still_declarable_by_free_text() {
        use arrow::datatypes::Field;
        let schema = std::sync::Arc::new(arrow::datatypes::Schema::new(vec![
            Field::new("clean_id", D::Int64, false),
            // SF6 (reviewer gate, admission-remediation cut): a legal Parquet column name that
            // happens to contain a comma. `candidate_columns` is comma-joined on the wire
            // (`kernel/src/skp.rs::error_of`) and comma-split by the shell, so this name must not
            // appear in the *offered* candidate list -- it would render as two phantom candidates.
            Field::new("a,b", D::Int64, false),
        ]));
        assert_eq!(
            candidate_identity_columns(&schema),
            vec!["clean_id".to_string()],
            "the comma-bearing column must not appear in the comma-joined candidate list"
        );
        // Still declarable: a caller who already knows the exact column name (typed directly, not
        // picked off the candidate list above) reaches ordinary type admission unaffected by the
        // candidate-list omission -- the omission narrows what is *offered*, not what is usable.
        assert!(
            admit_column_type("a,b", &D::Int64, &schema, &IdSource::File).is_ok(),
            "a comma-bearing column must still be declarable and type-admitted by its exact name"
        );
    }

    #[test]
    fn the_envelope_value_names_the_column_a_mapped_identity_came_from() {
        let native = IdSource::File;
        assert_eq!(native.as_envelope_value(), "file:id");

        let mapped = IdSource::Mapped {
            column: "parcel_key".into(),
            by: "operator".into(),
            at: "2026-08-05T00:00:00Z".into(),
        };
        // Two callers declaring different columns get two identity spaces over the same bytes;
        // the column name is what lets a consumer tell them apart (ADR-016 Consequences).
        assert_eq!(mapped.as_envelope_value(), "mapped:parcel_key");
    }

    #[test]
    fn uniqueness_is_reported_as_what_was_checked() {
        assert_eq!(
            IdUniqueness::VerifiedAtOpenFullFile.as_str(),
            "verified-at-open-full-file"
        );
        assert_eq!(
            IdUniqueness::DeclaredNotVerified.as_str(),
            "declared-not-verified"
        );
    }

    #[test]
    fn js_exactness_is_unknown_rather_than_assumed_when_nothing_was_verified() {
        let unverified = DatasetIdentity::new(
            IdSource::File,
            IdUniqueness::DeclaredNotVerified,
            None,
            None,
        );
        assert_eq!(
            unverified.js_exact(),
            None,
            "unknown must not default to true"
        );

        let small = DatasetIdentity::new(
            IdSource::File,
            IdUniqueness::VerifiedAtOpenFullFile,
            Some(10),
            Some(9),
        );
        assert_eq!(small.js_exact(), Some(true));

        let huge = DatasetIdentity::new(
            IdSource::File,
            IdUniqueness::VerifiedAtOpenFullFile,
            Some(2),
            Some(JS_EXACT_INTEGER_LIMIT),
        );
        assert_eq!(
            huge.js_exact(),
            Some(false),
            "2^53 itself does not round-trip"
        );
    }
}
