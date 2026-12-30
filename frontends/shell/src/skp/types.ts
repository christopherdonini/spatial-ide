// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Christopher Donini and the Spatial IDE contributors

import type { DecU64, HexF64 } from "./codec";

/**
 * SKP v0 wire types. Field names and shapes mirror `protocol/skp/src/v0/commands.rs` exactly --
 * snake_case included -- because the same shape is both the Rust fixture-verified wire contract and
 * this client's request/response types, and renaming anything here is the kind of drift
 * `protocol/skp/tests/data/*.json` exists to catch (see `__tests__/fixtures.test.ts`).
 *
 * See `protocol/skp/SKP-V0.md` for the design note and the mandatory named-deferral list this
 * client must not silently exceed (no capability discovery, no idempotency, no subscriptions, …).
 */
export const SKP_VERSION = "skp/0.23";

/** The single dialect `skp/0.1` admits for `Filter.predicate` (see `Filter` below). `skp/1` is
 * RESERVED (docs/07's 1.0 freeze); a second dialect, if one is ever added, gets its own version
 * string, not a silent addition to this one. */
export const FILTER_DIALECT_DUCKDB_EXPR_0 = "duckdb-expr/0";

export interface SkpError {
  code: string;
  message: string;
  fields: Record<string, string>;
}

/** `skp/0.2`: a caller-asserted CRS for `open_dataset` (ADR-015 §4). Admitted only over a file
 * that declares no CRS; refused, without comparing, over a file that already declares one
 * (`engine.crs_assertion_conflict`). No attribution field -- the wire never carries `by`/`at`
 * (ADR-004 Amendment 4); the host mints both when it records the assertion. */
export interface CrsAssertion {
  identifier: string;
  definition_json: string;
}

/** `skp/0.2`: a caller declaration of which column carries stable feature identity (ADR-016
 * §3-§7). No attribution field, for the same reason as `CrsAssertion`. */
export interface IdentityDeclaration {
  column: string;
}

export interface OpenDatasetRequest {
  skp: string;
  path: string;
  cancel_key: string;
  /** `skp/0.2`. `null` declares "no assertion" -- always present on the wire, matches
   * `bbox_crs`/`filter`'s own discipline (never an omitted key). */
  crs_assertion: CrsAssertion | null;
  /** `skp/0.2`. `null` declares "no declaration" -- same discipline as `crs_assertion`. */
  identity: IdentityDeclaration | null;
  /** `skp/0.16` (ADR-016, Amendment 3): the user's choice to open a file whose own `id` column cannot serve by row position, for this session only. Always present, `false` for no choice,
   * never beside an `identity`. */
  set_aside_file_id: boolean;
}
export interface OpenDatasetResponse {
  dataset: string;
  /** `skp/0.5`, the advisory source-change watcher (ADR-035 D4): minted once per successful open,
   * after admission. Returned once, here; carried again only on the `dataset_session_ended` event
   * that ends this open's generation. Authorizes nothing -- no request ever accepts it back. */
  session: string;
}

export interface DescribeRequest {
  skp: string;
  dataset: string;
}

/** `skp/0.21`: the seven facts a `geo` key is compared in, in the order the record lists them. */
export type GeoKeyName = "version" | "primary_column" | "encoding" | "geometry_types" | "crs" | "covering" | "bbox";

/** `skp/0.21`: what the open recorded of the file's other `geo` keys. `differs_in` is not empty, or `some_unusable` is true. It carries no text from the file. */
export interface OtherGeoKeysInfo {
  keys: number;
  differs_in: GeoKeyName[];
  some_unusable: boolean;
}

export interface SourceInfo {
  path_display: string;
  geoparquet_version: string;
  /** `skp/0.21`: the file's other `geo` keys beside the first, which is the one read; `null` where there is nothing to tell. Declared optional here so that a describe built by hand still types; the wire always carries the key, and `__tests__/fixtures.test.ts` pins it on the real fixtures. */
  other_geo_keys?: OtherGeoKeysInfo | null;
}

export interface CrsInfo {
  identifier: string;
  definition_json: string | null;
  /** `"file"` | `"caller_asserted"` | `"format-rule"`.
   *
   * `"format-rule"` is `skp/0.3`'s value-domain widening of this existing key -- the human's ruling
   * of 2026-09-16 (`DECISIONS-PENDING.md` RULED 2026-09-16 -- question round 3, item 3). An
   * admission the format's absent-`crs`-key rule supplied used to record `"file"`, which said the
   * file declared a CRS it does not declare, and that false record reached published bundle
   * manifests. `provenance` below carries which rule supplied it. */
  source: string;
  asserted_by: string | null;
  asserted_at: string | null;
  /** ADR-026 decision 2 (P2): `Some` only when `source === "caller_asserted"` --
   * `catalog:<id>@sha256:<first-12-hex>` on an exact content-hash match against the pinned in-tree
   * catalog, `pasted` otherwise. Host-derived at open; `null` for `source === "file"`. */
  definition_provenance: string | null;
  axis_order: string;
  axis_normalization: string;
  /** `skp/0.3` (Brief A boundary 9): how this dataset's CRS was established --
   * `"crs:declared"`, `"crs:asserted"` or `"crs:format-default"`. A recorded fact, never a
   * judgement: it says nothing about whether the file's producer conformed to the rule read. */
  provenance: string;
  /** `skp/0.3` (Brief A boundary 9): how the **data's** axis order was established --
   * `"axis:declared"` or `"axis:format-override"`. */
  axis_provenance: string;
  /** `skp/0.3`: the display-convention sentence for a geographic-degrees dataset, **carried over
   * the wire from the Rust constant** (`engine/src/crs.rs`'s `GEOGRAPHIC_DISPLAY_CONVENTION`) and
   * never retyped as a TypeScript literal -- the P2 architect's rule, which is why this is a
   * field and not a string in this repository's frontend. `null` for every other dataset.
   *
   * A display statement only: no coordinate value is transformed, and `axis_normalization` stays
   * `"none-performed"`. Render it verbatim; never paraphrase or shorten it. */
  display_convention: string | null;
  /** `skp/0.4`, crs-unit-fact-and-bounds: the engine's recorded
   * `AdmissionRecord::coordinate_unit` class. `"other"` means both axes named one unit that is
   * neither degree nor metre; its name is not carried, and neither is the unit's source. */
  unit: CrsUnit;
}

/** `skp/0.4`, crs-unit-fact-and-bounds: a closed projection of `spatial_engine::CoordinateUnit`
 * (`engine/src/geoparquet.rs`) mirroring `protocol/skp/src/v0/commands.rs`'s `CrsUnit` exactly.
 * There is no fifth value and no default. */
export type CrsUnit = "degree" | "metre" | "other" | "unestablished";

export interface GeometryInfo {
  column: string;
  /** The engine's encoding for this open, `"geoarrow.polygon"`, `"geoarrow.multipolygon"`,
   * `"geoarrow.point"`, `"geoarrow.linestring"` or `"geoarrow.multilinestring"` (ADR-034
   * Decision 2; the third value is `skp/0.10`, the fourth and fifth `skp/0.11`): the engine's
   * fact, never the file's own type. */
  encoding: string;
  /** `skp/0.9`. The file's `geometry_types` as declared, in declared order and case as written
   * (ADR-034 Decision 3). `null` means the key is absent from the file; `[]` means the file
   * declares an empty list. The two are different facts. */
  declared_types: string[] | null;
  coordinate_layout: string;
  frame: string;
}

export interface IdentityInfo {
  source: string;
  uniqueness: string;
  verified_rows: DecU64 | null;
  max_value: DecU64 | null;
  js_exact: boolean | null;
  /** `skp/0.3` (Brief A boundary 9): `"native"`, `"mapped"` or `"session-ordinal"`. */
  class: string;
  /** `skp/0.3`: the session-tier statement, non-null exactly when `class === "session-ordinal"`,
   * carried verbatim from the Rust constant for the reason `display_convention` is.
   *
   * It makes **no snapshot claim** -- it says the identity does not outlive the open. No
   * generation value accompanies it, here or anywhere else on the wire: the generation is kernel
   * and client state, and this client mirrors it by live-ticket set rather than by value. */
  session_statement: string | null;
  /** `skp/0.15` (ADR-016, Amendment 2 and the Note 2026-11-26): the engine's candidate list for a declaration, non-null exactly when `class === "session-ordinal"` --
   * every column whose type `open_dataset` admits as an identity column, less the columns the engine leaves out of the list: a name that holds a comma, a name nothing can address (`SKP-V0.md` §8's skp/0.15 entry) and, on an open made by `set_aside_file_id`, the file's own `id` column, in schema order, unranked, with nothing preselected; it may be empty. On a native or a mapped
   * identity the wire carries the key as `null`. Declared optional here so that a describe from before `skp/0.15` still types; the wire always carries the key, and
   * `__tests__/fixtures.test.ts` pins it on the real fixture. Never a declaration and never a recommendation. */
  candidate_columns?: string[] | null;
  /** `skp/0.16` (ADR-016, Amendment 3): `"id"` exactly when the dataset is on the session tier by the user's choice to set aside the file's own `id` column, and `null` on
   * every other open. Declared optional here so that a describe from before `skp/0.16` still types; the wire always carries the key, and `__tests__/fixtures.test.ts` pins
   * it on the real fixtures. */
  set_aside_column?: string | null;
}

/** `skp/0.3` (Brief A boundary 9): what the range check was decided from at this open.
 *
 * **A sanity check convicts, never confirms.** Nothing here says a file passed, is valid or was
 * verified; `"none"` means *not checked*. Do not render it as a green tick. */
export interface SanityInfo {
  /** `"metadata"`, `"sample"` or `"none"`. */
  level: string;
  reason: string;
}

export interface FieldInfo {
  name: string;
  arrow_type: string;
  nullable: boolean;
  /** `skp/0.6`, attribute projection on `viewport_query`. Whether this column could be named in a
   * `viewport_query.columns` projection today, live -- never a claim about publishing: a
   * projectable `Float32`, dictionary or `Date32` column is still refused at publish preflight by the
   * bundle-format restriction. */
  projectable: boolean;
  /** `skp/0.20`, a column's own name in the file. The file's own name for this column, where `name`
   * is not it; `null` when the two are the same, byte for byte. `""` is a column whose name in the
   * file is empty, so a client tests for `null` or `undefined` and never for a falsy value. Top-level
   * columns only. `name` stays the bound name and the only name a request takes. Absent reads as
   * `null`. */
  name_in_file?: string | null;
}

export interface RowCount {
  basis: string;
  value: DecU64 | null;
}

export interface Extent {
  basis: string;
  value: [HexF64, HexF64, HexF64, HexF64] | null;
}

export interface LicenseInfo {
  license: string | null;
  attribution: string | null;
  redistribution: string | null;
  declares_anything: boolean;
}

export interface DescribeResponse {
  source: SourceInfo;
  crs: CrsInfo;
  geometry: GeometryInfo;
  identity: IdentityInfo;
  schema: FieldInfo[];
  covering_bbox: boolean;
  row_count: RowCount;
  extent: Extent;
  license: LicenseInfo;
  /** `skp/0.3` (Brief A boundary 9). */
  sanity: SanityInfo;
  /** `skp/0.5`, the advisory source-change watcher. Fixed at admission and never rewritten by a
   * later loss (rule 3) -- a dataset with no armed watch reports `checks-only` with the reason
   * naming why. Independent of `checks` and `session_end`: neither field ever rewrites another. */
  coverage: SourceCoverage;
  /** `skp/0.5`. What structural-descriptor components this open could not establish, carried on
   * the wire for the first time (ADR-016 A1 item 2's owed display). */
  checks: SourceChecks;
  /** `skp/0.5`. `Some` (non-null) exactly once this dataset's generation has ended; the key is
   * always present. */
  session_end: EndReason | null;
}

/** `skp/0.5`. Whether this open's source is under active OS notification, or falls back to the
 * pre-check/post-check descriptor comparison alone. Closed, kebab-case, no fallback (the
 * `skp/0.4` `CrsUnit` precedent). */
export type CoverageState = "watching" | "checks-only";

export interface SourceCoverage {
  state: CoverageState;
  /** `Some` (non-null) exactly for `checks-only` -- the key is always present. */
  reason: string | null;
}

/** `skp/0.5`. Whether every structural-descriptor component was established at open. */
export type ChecksState = "full" | "degraded";

/** `skp/0.5`. A structural-descriptor component this open could not establish. */
export type CheckComponent = "mtime" | "footer-hash";

export interface SourceChecks {
  state: ChecksState;
  /** Non-empty exactly for `degraded`. */
  components: CheckComponent[];
}

/** `skp/0.5`. Why a dataset-session generation ended -- carried on `describe.session_end` and on
 * the `skp://dataset_session_ended` event. Closed, kebab-case, no fallback. */
export type EndReason = "observed-change" | "coverage-lost";

export interface Bbox {
  xmin: HexF64;
  ymin: HexF64;
  xmax: HexF64;
  ymax: HexF64;
}

/** A row filter carried on `viewport_query` -- a boolean expression in the declared `dialect`,
 * never a whole SQL statement, never a derived-dataset handle (`protocol/skp/src/v0/commands.rs`'s
 * `Filter`, design note item 1). This client does not parse or admit `predicate`; only the kernel
 * does, and it may refuse it. */
export interface Filter {
  predicate: string;
  dialect: string; // the one admitted value is `FILTER_DIALECT_DUCKDB_EXPR_0`
}

export interface ViewportQueryRequest {
  skp: string;
  dataset: string;
  bbox: Bbox | null;
  bbox_crs: string | null;
  limit: DecU64 | null;
  filter: Filter | null; // always present, `null` means no filter (matches `bbox_crs`'s discipline)
  /** `skp/0.6`, attribute projection on `viewport_query`. An ordered, caller-declared attribute
   * projection. Always present; `null` means no attribute columns (unchanged from every version
   * before this one). `viewportQuery`'s callers pass the open's projection set (`projectionFor`),
   * which is `null` when no column is projectable. */
  columns: string[] | null;
  /** `skp/0.23`, the unplaced rows (ADR-038). Always present, never defaulted. `true` asks for the
   * rows whose stored box is missing, not finite or out of order, with no area (`bbox` must be
   * `null`); `issueUnplacedRows` (`residency/candidateArmSession.ts`) is the one caller that sends `true`. */
  unplaced_rows: boolean;
}
export interface ViewportQueryResponse {
  stream: string;
  expires_in_ms: number;
}

export interface CancelRequest {
  skp: string;
  handle: string;
}
/** SKP-V0.md section 1: `cancel`'s `state`, a closed set mirroring `protocol/skp/src/v0/commands.rs`'s
 * `CancelState` exactly. There is no fourth value and no default. Checked at compile time only. */
export type CancelState = "requested" | "unknown" | "already_terminal";
export interface CancelResponse {
  state: CancelState;
}

export interface CloseDatasetRequest {
  skp: string;
  dataset: string;
}
export interface CloseDatasetResponse {
  cancelled_streams: number;
}

/** `skp/0.13`, `record_step`: `fillColor`'s categorical value, ADR-017 section 5a's `Match` with its members spelled as the
 * wire spells them (`protocol/skp/tests/data/v0-record_step-request-style-set-fill-match.json`). Closed, and admitted on `fillColor` only. */
export interface StyleMatchValue {
  match: { column: string; cases: { when: string; then: string }[]; on_null: string; on_unmatched: string };
}

/** `skp/0.12`, `record_step`: the value one `style.set` step sets, one member per property, as
 * `protocol/skp/src/v0/commands.rs`'s `StyleSetParams` has them; `fillColor` also takes a match since `skp/0.13`
 * (`protocol/skp/SKP-V0.md` section 10.2). A colour is `#rrggbb` in lowercase; the kernel checks the spelling and the
 * range, this client does not. */
export type StyleSetParams =
  | { property: "fillColor"; value: string }
  | { property: "fillColor"; value: StyleMatchValue }
  | { property: "fillOpacity"; value: number }
  | { property: "outlineColor"; value: string }
  | { property: "outlineWidth"; value: { value: number; unit: "px" } };

/** `skp/0.12`: the two actions the kernel registers, `{action, params}` as ADR-036 section 6's `intent`
 * member. `filter` is always present, `null` for no filter. */
export type StepIntent =
  | { action: "filter.apply"; params: { filter: Filter | null } }
  | { action: "style.set"; params: StyleSetParams };

/** `skp/0.12`. No id, time, actor or effect crosses the wire: the host mints them (ADR-004 Amendment 4). */
export interface RecordStepRequest {
  skp: string;
  dataset: string;
  intent: StepIntent;
}
/** An empty closed object: nothing reads a step id at this version. */
export type RecordStepResponse = Record<string, never>;

/** `skp/0.13`, `save_project`: one filter clause as the project file holds it -- its text as typed and
 * whether it is on. It carries no id (`protocol/skp/src/v0/commands.rs`'s `FilterClause`). */
export interface ProjectFilterClause {
  text: string;
  enabled: boolean;
}

/** `skp/0.13`: the map view as the project file holds it -- the point at the middle of the canvas, x then
 * y, in the dataset's own space, and the base-2 log of the CSS pixels one unit of that space spans. Each
 * number is a `HexF64`. It carries no `crs`: the kernel writes the space the open was admitted in. */
export interface ProjectView {
  centre: [HexF64, HexF64];
  zoom: HexF64;
}

/** `skp/0.13`: the `workspace` member of a project file as the shell holds it, in the file's order.
 * `filter` is always present, `null` for no filter. `style` is ADR-017 section 5a's style document as a
 * JSON object; the kernel parses it. A selection made by clicking has no member. */
export interface ProjectWorkspace {
  filter: Filter | null;
  clauses: ProjectFilterClause[];
  style: Record<string, unknown>;
  view: ProjectView;
}

/** `skp/0.13`. `folder` is the project folder from the native picker, present only at the first save of an
 * open and `null` at every later one; the key is always present. */
export interface SaveProjectRequest {
  skp: string;
  dataset: string;
  folder: string | null;
  workspace: ProjectWorkspace;
}

/** `skp/0.13`: whether the session history took the `saved-here` mark. The project file was written in both cases. */
export type HistoryMarkState = "written" | "withheld";

/** `skp/0.13`: what the project file carries for the data beside its `machine-recorded` locator, as the kernel judged it at this
 * save. `carried`: a `project-relative` locator too. In each of the other three the file carries the `machine-recorded` locator only. */
export type ProjectRelativeLocator = "carried" | "outside" | "no-canonical-spelling" | "through-link";

/** `skp/0.13`. `project` is the project's identity (`spatial://project/` and 32 hex characters); no path crosses.
 * `project_relative` is the resolver's judgment at this save, always present. */
export interface SaveProjectResponse {
  project: string;
  history_mark: HistoryMarkState;
  project_relative: ProjectRelativeLocator;
}

/** `skp/0.5`, the advisory source-change watcher (ADR-035 D4). The one named exception to "no
 * server-to-client push" -- a Tauri event, never a websocket frame. `skp/events.ts`'s
 * `decodeDatasetSessionEnded` and `listenDatasetSessionEnded` consume this event; this file
 * mirrors only the wire shape. */
export const DATASET_SESSION_ENDED_EVENT = "skp://dataset_session_ended";

/** The event payload -- exactly two members (rider (b); ADR-035 D4). No generation value. */
export interface DatasetSessionEnded {
  session: string;
  reason: EndReason;
}

/** `skp/0.14`, `open_project`: the client's answer to a `question` reply. */
export type ReopenAnswer = "copy" | "same";

/** `skp/0.14`: a reopen's request. `answer` and `relink` are always present, `null` for none; `folder` is an absolute UTF-8 path (SKP-V0.md section 12.2). */
export interface OpenProjectRequest {
  skp: string;
  folder: string;
  cancel_key: string;
  answer: ReopenAnswer | null;
  relink: string | null;
  /** `skp/0.16`: the user's choice to open the data by row position at this call alone (SKP-V0.md section 12.3), always present, `false` for none. The project file records nothing of it. */
  set_aside_file_id: boolean;
}

/** Whether the saved view applies to the reopened data. `basis` names both spaces by identifiers, each cut by the kernel at 262 bytes, and holds no path. */
export type ReopenView = { state: "applies" } | { state: "saved-in-another-space"; basis: string };

/** A component of the file's observation that differs, in the engine's own words. */
export type ObservedChange = "size" | "mtime" | "footer-length" | "footer-hash";

/** A claim of the admission that differs from the one the project file recorded. */
export type AdmissionChange = "crs" | "identity";

/** What differs between the project file's reference to the data and the data as opened; names only. Both lists are empty exactly when no component differed. */
export interface ReopenCheck {
  observed: ObservedChange[];
  admission: AdmissionChange[];
}

/** Why a lineage file was refused whole: a reason, and a line number where there is one. No rule text crosses. */
export type LineageRefusal =
  | { reason: "over-bound"; line: number | null; limit: number }
  | { reason: "damaged"; line: number }
  | { reason: "unreadable" }
  | { reason: "through-link" };

/** The lineage file in the project folder, against the lineage the project file records. */
export type FolderLineageFact =
  | "absent"
  | "not-read"
  | "recorded"
  | "recorded-with-lines-after"
  | "not-the-recorded-one"
  | { refused: LineageRefusal };

/** The previous lineage file kept on this machine. */
export type PreviousLineageFact = "absent" | "used" | "not-the-recorded-one" | { refused: LineageRefusal };

/** Two facts about the lineage files of a reopen. `previous_file` is `null` where there was none to look for. */
export interface ReopenLineage {
  folder_file: FolderLineageFact;
  previous_file: PreviousLineageFact | null;
}

/** A reopened project. `project` is its identity, a new one after the answer `copy`. `dataset` and `session` are what `open_dataset` returns. */
export interface OpenedProject {
  project: string;
  dataset: string;
  session: string;
  workspace: ProjectWorkspace;
  view: ReopenView;
  check: ReopenCheck;
  lineage: ReopenLineage;
}

/** The folder is not one the machine remembers for the project, and the folder it remembers first still holds a project of this identity or one it cannot read. */
export interface ReopenQuestion {
  kind: "copy-or-same";
}

/** No file was found for the data. `file_name` is a last name, never a path, cut by the kernel at 262 bytes, and `null` when no location is recorded. */
export interface ReopenNotFound {
  file_name: string | null;
}

/** `skp/0.14`: one of three replies, externally tagged. No reply carries a path. */
export type OpenProjectResponse = { opened: OpenedProject } | { question: ReopenQuestion } | { not_found: ReopenNotFound };

/** `skp/0.18`, `list_recoverable`: with `dataset` `null`, the sessions an earlier run left; with a reopen's handle, that project's record. Always present. */
export interface ListRecoverableRequest {
  skp: string;
  dataset: string | null;
}

/** Why a listed record cannot be recovered; Discard stays. */
export type CannotBeOfferedReason = "no-step" | "later-version" | "locations-refused";

/** Why the record cannot be recovered, or what the kernel knows of its data. At a start, what the kernel found at the data file's place by its metadata alone: a fact at the moment of the list. At a project's open, an offered record is `found` with no look at that place, since the reopen that gave the handle opened the project's data; `recover_session` with that handle opens nothing and refuses a record whose dataset is not the open's. `not-found` is not given there. */
export type RecoverableData = { state: "found" } | { state: "not-found" } | { state: "cannot-be-offered"; reason: CannotBeOfferedReason };

/** One record a run left. `record` is a name in the session store, never a path; `file_name` is a last name, or `null`; a record that cannot be offered has `null` and `0`. */
export interface RecoverableRecord {
  record: string;
  file_name: string | null;
  last_step_at: string | null;
  steps: number;
  data: RecoverableData;
}

/** `more` is true when a record was left out of the list. */
export interface ListRecoverableResponse {
  records: RecoverableRecord[];
  more: boolean;
}

/** `skp/0.18`, `recover_session`: with `dataset` `null` the kernel opens the record's data under `cancel_key`; with a handle the record is a project's and the handle is the open `open_project` replied with. */
export interface RecoverSessionRequest {
  skp: string;
  record: string;
  cancel_key: string;
  dataset: string | null;
}

/** What `recover_session` opened, when it opened: the session and the check of the data against the record's reference. */
export interface RecoveredOpen {
  session: string;
  check: ReopenCheck;
}

/** `opened` is `null` for a handle given. `steps` are the last step for each key a step set, as the intents the client applies. */
export interface RecoverSessionResponse {
  dataset: string;
  opened: RecoveredOpen | null;
  steps: StepIntent[];
}

/** `skp/0.18`, `discard_recoverable`: removes a record that is not held. */
export interface DiscardRecoverableRequest {
  skp: string;
  record: string;
}

/** The reply carries no member. */
export type DiscardRecoverableResponse = Record<string, never>;
