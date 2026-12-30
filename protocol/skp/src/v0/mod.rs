// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

//! SKP v0 — eleven commands, no more. See `../../SKP-V0.md`.

pub mod codec;
pub mod commands;
pub mod error;
pub mod events;
pub mod handles;

pub use codec::{DecU64, HexF64, HexF64ParseError};
pub use commands::*;
pub use error::SkpError;
pub use events::{DatasetSessionEnded, DATASET_SESSION_ENDED_EVENT};
pub use handles::{CancelKey, DatasetHandle, SessionRef, StreamHandle};

/// The one version string this crate speaks. A host compares an incoming request's `skp` field with
/// `==`; anything else is `SkpError::version_unsupported` (SKP-V0.md §4 item 3 — there is
/// deliberately no negotiation beyond this).
///
/// `skp/0.1` (sql-filter cut): adds `viewport_query.filter`. `deny_unknown_fields` is kept both
/// directions and the comparison stays `==`, so a `skp/0` client and a `skp/0.1` host still fail on
/// the first call rather than silently tolerating the new field either way. `skp/1` is RESERVED
/// (docs/07's 1.0 freeze) and must not be used for any interim version.
///
/// `skp/0.2` (admission-remediation cut, P0): adds `open_dataset.crs_assertion` and
/// `open_dataset.identity`, plus `candidate_columns` on the `engine.identity_unusable` refusal.
/// Same discipline again: `deny_unknown_fields` both directions, `==` unchanged, every fixture on
/// both sides of the wire updated in this commit (`SKP-V0.md` §8).
///
/// `skp/0.3` (Brief A, P3): `describe` gains the four fields Brief A's settled boundary 9 names —
/// `crs.provenance`, `crs.axis_provenance`, `identity.class` (with its session-tier statement) and
/// the sanity-check level — plus the P2-held `crs.display_convention` carrier; and three new typed
/// refusals appear (`engine.source_changed`, `engine.identity_ordinal_partitioned_unsupported`,
/// `engine.internal_inconsistency`) beside the publish-class `publish.geographic_crs_not_publishable`.
/// **No generation value crosses the wire in either direction** (boundary 9;
/// `engine/ADMISSION-PREREGISTRATION.md` §13 D): generation attribution rides the existing ticket,
/// and `protocol/data-plane/` has an empty diff. Same discipline for the fourth time:
/// `deny_unknown_fields` both directions, `==` unchanged, every fixture on both sides of the wire
/// updated in this commit (`SKP-V0.md` §8's `skp/0.3` entry lists the full field set).
///
/// `skp/0.4` (crs-unit-fact-and-bounds): `describe` gains one member, `crs.unit`, a closed
/// four-value enum (`CrsUnit`) carrying the engine's recorded `AdmissionRecord::coordinate_unit`
/// class. No request member, no command, no refusal code; `protocol/data-plane/` has an empty
/// diff; no MCP surface. Same discipline again: `deny_unknown_fields` both directions, `==`
/// unchanged, every fixture on both sides of the wire updated in this commit (`SKP-V0.md` §8's
/// `skp/0.4` entry lists the full field set).
///
/// `skp/0.5` (the advisory source-change watcher, `engine/SOURCE-WATCHER-PREREGISTRATION.md`):
/// `OpenDatasetResponse` gains `session: SessionRef`; `DescribeResponse` gains `coverage`, `checks`
/// and `session_end`; and one new control-plane event, [`DatasetSessionEnded`] on
/// [`DATASET_SESSION_ENDED_EVENT`] — the one named exception to §4 item 7's rule against
/// server-to-client push. No generation value crosses the wire (rider (a)). Same discipline again:
/// `deny_unknown_fields` both directions, `==` unchanged, every fixture on both sides of the wire
/// updated in this commit (`SKP-V0.md` §8's `skp/0.5` entry lists the full field set).
///
/// `skp/0.6` (attribute projection on `viewport_query`, Brief B stage B1,
/// `engine/B1-PROJECTION-PREREGISTRATION.md`): `ViewportQueryRequest` gains
/// `columns: Option<Vec<String>>`, an ordered, caller-declared attribute projection; `FieldInfo`
/// gains `projectable: bool` on every `describe` schema row; and seven new `skp.projection_*`
/// refusal codes appear, admitted synchronously and pre-lease, pre-mint (SKP-V0.md §9). No new
/// command; no wire list-size ceiling beyond the declared column-count ceiling;
/// `protocol/data-plane/` has an empty diff — the widening rides the existing Arrow IPC schema,
/// never the control plane. `deny_unknown_fields` both directions and `==` unchanged. The literal
/// bump landed in `6cd1764` with both sides' fixtures. The version's fixtures also changed in
/// `2963021` (ahead of the bump, with the Rust fixture test; the TypeScript fixture test followed
/// in `6cd1764`), `9348a40` and `5358ff6` (`SKP-V0.md` §4 item 13; §8's `skp/0.6` entry lists the
/// full field set).
///
/// `skp/0.7` (§10 Amendment 12, wave-2 A2-1, `engine/B1-PROJECTION-PREREGISTRATION.md`): one new
/// `skp.projection_column_name_not_addressable` refusal code, with fields `column` and `detail` —
/// a column whose bound name does not round-trip through this engine's own admission (DuckDB's
/// Arrow export truncated it at U+0000, or the name itself carries U+0000) can never be projected,
/// filtered by name, or serve as geometry or identity. No new request or response member; no new
/// command; `protocol/data-plane/` has an empty diff. Same discipline again: `deny_unknown_fields`
/// both directions, `==` unchanged, both sides' fixtures and the new error fixture updated in the
/// same commit as the literal bump (`SKP-V0.md` §8's `skp/0.7` entry; §9.5).
///
/// `skp/0.8` (bind admission's type rules, `engine/FILTER-BIND-COERCIONS-PREREGISTRATION.md`, node
/// `filter-bind-admission-implicit-coercions`): one new `skp.filter_type_not_admitted` refusal
/// code, with fields `construct`, `operand_types` (entries joined with `; `) and `reason` (one of
/// five fixed values; ADR-021's Note 2026-09-30). No new request or response member; no new
/// command; `protocol/data-plane/` has an empty diff. Same discipline again: `deny_unknown_fields`
/// both directions, `==` unchanged, both sides' fixtures and the new error fixture updated in the
/// same commit as the literal bump (`SKP-V0.md` §8's `skp/0.8` entry; §7.5).
///
/// `skp/0.9` (MultiPolygon admission, ADR-034, `engine/MULTIPOLYGON-MP1-PREREGISTRATION.md`, node
/// `geometry-types-beyond-polygons`): `describe`'s `geometry.encoding` gains a second value,
/// `geoarrow.multipolygon`, and `geometry` gains one member, `declared_types` (the file's
/// `geometry_types` as declared; `null` when the key is absent, `[]` when declared empty). No new
/// command, request member or error code; `protocol/data-plane/` has an empty diff. Same discipline
/// again: `deny_unknown_fields` both directions, `==` unchanged, both sides' fixtures updated in
/// the same commit as the literal bump (`SKP-V0.md` §8's `skp/0.9` entry).
///
/// `skp/0.10` (Point admission, ADR-034, `engine/GEOMETRY-POINTS-PREREGISTRATION.md`, node
/// `geometry-points-cut`): `describe`'s `geometry.encoding` gains a third value, `geoarrow.point`.
/// No new member, command, request member or error code; `protocol/data-plane/` has an empty diff.
/// Same discipline again: `deny_unknown_fields` both directions, `==` unchanged, both sides'
/// fixtures updated in the same commit as the literal bump (`SKP-V0.md` §8's `skp/0.10` entry).
///
/// `skp/0.11` (LineString and MultiLineString admission, ADR-034,
/// `engine/GEOMETRY-LINES-PREREGISTRATION.md`, node `geometry-lines-cut`): `describe`'s
/// `geometry.encoding` gains a fourth and a fifth value, `geoarrow.linestring` and
/// `geoarrow.multilinestring`. No new member, command, request member or error code;
/// `protocol/data-plane/` has an empty diff. Same discipline again: `deny_unknown_fields` both
/// directions, `==` unchanged, both sides' fixtures updated in the same commit as the literal bump
/// (`SKP-V0.md` §8's `skp/0.11` entry).
///
/// `skp/0.12` (B2 piece 1b, `kernel/B2-1B-RECORDING-PREREGISTRATION.md`): a sixth command,
/// `record_step` (`SKP-V0.md` §10), a closed `StepIntent`, an empty `RecordStepResponse` and five
/// `skp.*` refusal codes. The five other commands are unchanged; `protocol/data-plane/` has an
/// empty diff. Same discipline again: `deny_unknown_fields` both directions, `==` unchanged, the
/// fixtures updated in the same commit as the literal bump (`SKP-V0.md` §8's `skp/0.12` entry).
///
/// `skp/0.13` (B2 piece 1c, step 1, `kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md`): a seventh
/// command, `save_project` (`SKP-V0.md` §11), its request and response types, and five `skp.*`
/// refusal codes. `record_step`'s `style.set` for `fillColor` also admits a categorical match
/// (`ColourMatch`, `SKP-V0.md` §10.2). The other five commands are unchanged;
/// `protocol/data-plane/` has an empty diff. Same discipline again: `deny_unknown_fields` both
/// directions, `==` unchanged, the fixtures updated in the same commit as the literal bump
/// (`SKP-V0.md` §8's `skp/0.13` entry).
///
/// `skp/0.14` (B2 piece 1c, step 2, `kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md`): an eighth
/// command, `open_project` (`SKP-V0.md` §12), its request and its three-member reply, and nine new
/// `skp.*` refusal codes: `project_file_unreadable`, `project_machine_record_refused`,
/// `project_known_folders_full`, `project_open_elsewhere`, `project_machine_store_failed`,
/// `project_target_unresolvable`, `project_target_through_link`, `project_target_wrong_kind` and
/// `project_file_names_another_project`. `project_file_refused` and `cancel_key_in_use` take new
/// messages. The other seven commands keep their requests and replies. Of these codes and messages,
/// `save_project` can return `project_file_names_another_project`, `project_machine_record_refused`
/// where it returned `project_file_refused`, and `project_file_refused`'s new message, and
/// `open_dataset` can return `cancel_key_in_use`'s; `protocol/data-plane/` has an empty diff. Same
/// discipline again: `deny_unknown_fields` both directions, `==` unchanged, the fixtures updated in
/// the same commit as the literal bump (`SKP-V0.md` §8's `skp/0.14` entry).
///
/// `skp/0.15` (identity-declaration-route-for-session-tier, ADR-016 Amendment 2 and the Note
/// 2026-11-26): `describe`'s `identity` gains `candidate_columns: Option<Vec<String>>`, the engine's
/// candidate list on the session tier and `null`, still present, on a native or a mapped identity
/// (`SKP-V0.md` §1 and §8's `skp/0.15` entry). No command, request member, code or message is
/// added, removed or changed, and `protocol/data-plane/` has an empty diff; the partitioned refusal's fixture message is brought to the engine's Display; the engine message itself is unchanged. Same discipline again:
/// `deny_unknown_fields` both directions, `==` unchanged, the fixtures updated in the same commit as
/// the literal bump.
///
/// `skp/0.16` (text-id-opens-for-the-session-by-row-position, ADR-016 Amendment 3): `open_dataset`
/// and `open_project` gain the request member `set_aside_file_id: bool`, always present and `false`
/// for no choice, `describe`'s `identity` gains `set_aside_column: Option<String>`, `null` except on
/// an open made by that choice, and a new code, `engine.identity_set_aside_refused` (`detail`)
/// (`SKP-V0.md` §1, §5 and §8's `skp/0.16` entry). `protocol/data-plane/` has an empty diff. Same
/// discipline again: `deny_unknown_fields` both directions, `==` unchanged, the fixtures updated in
/// the same commit as the literal bump.
/// `skp/0.17` (text-id-reopen-with-a-recorded-declaration, ADR-016 Amendment 3, Decision 1): `engine.identity_unusable`
/// gains the field `identity_source`, the source the engine checked, `file:id` or `mapped:<column>`. One field on one
/// code: no command, request member, reply member, code or message is added, removed or changed
/// (`SKP-V0.md` §8's `skp/0.17` entry). `protocol/data-plane/` has an empty diff. Same discipline again:
/// `deny_unknown_fields` both directions, `==` unchanged, the fixtures updated in the same commit as the literal bump.
///
/// `skp/0.18` (B2 piece 1c, step 3, `kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`): a ninth, a tenth and an
/// eleventh command, `list_recoverable`, `recover_session` and `discard_recoverable` (`SKP-V0.md` §13 to §15), their
/// requests and replies, and four new `skp.*` refusal codes: `recoverable_record_locked`, `recoverable_record_unknown`,
/// `recoverable_record_refused` and `recoverable_record_not_for_this_open`. The other eight commands keep their requests
/// and replies; `protocol/data-plane/` has an empty diff. Same discipline again: `deny_unknown_fields` both directions,
/// `==` unchanged, the fixtures updated in the same commit as the literal bump (`SKP-V0.md` §8's `skp/0.18` entry).
///
/// `skp/0.19` (a file's own `file_row_number` column, ADR-016's note on such a file): `identity_source` gains a third
/// value and three messages change; no command, member, code or field (`SKP-V0.md` §8's `skp/0.19` entry).
///
/// `skp/0.20` (a column's own name in the file, `name_in_file`): `FieldInfo` gains `name_in_file: Option<String>` on every
/// `describe` schema row, always present, `null` where the file's own name is the shown one. One member of one reply: no
/// command, request member, code or message changes; `protocol/data-plane/` has an empty diff (`SKP-V0.md` §8's `skp/0.20`
/// entry).
///
/// `skp/0.21` (the other `geo` keys of a file, `source.other_geo_keys`): `SourceInfo` gains `other_geo_keys`, always present, `null` where there is
/// nothing to tell. One member of one reply: no command, request member, code or message changes; `protocol/data-plane/` has an empty diff
/// (`SKP-V0.md` §8's `skp/0.21` entry).
///
/// `skp/0.22` (a date column is shown): no member, command, request member or code changes. `describe`'s `projectable` is `true` for an
/// Arrow `Date32` column, the data plane carries it as `Date32`, and the text of a refusal for a type not supported gains dates; `protocol/data-plane/`
/// has an empty diff (`SKP-V0.md` §8's `skp/0.22` entry).
///
/// `skp/0.23` (the unplaced rows, ADR-038): `ViewportQueryRequest` gains `unplaced_rows`, always present; a new
/// protocol code `skp.unplaced_rows_with_bbox`; no command (`SKP-V0.md` §8's `skp/0.23` entry). The data plane's own
/// change, a counted completed end (terminal code 6), is in `protocol/data-plane`.
pub const SKP_VERSION: &str = "skp/0.23";
