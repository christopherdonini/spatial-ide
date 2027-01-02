# SKP v0 — the skeleton's command set

**Status:** implemented by `protocol/skp` (types) and `kernel/src/skp.rs` (host). First real SKP
surface; everything before this cut spoke to the engine and the data plane directly, in-process,
with no control plane at all.
**Scope:** exactly what `frontends/shell` cut 1 needs and nothing else — `docs/10`'s "vertical
slices, not horizontal modules" applied to the protocol itself. This document is normative for v0;
it is not a promise about v1.
**Settled by:** the architect review gating `frontends/shell` cut 1 (2026-08-09), per CLAUDE.md's
architect-first workflow rule. Three premises in the cut brief were corrected in that review and the
corrections are recorded here rather than smoothed over (§2).

## 1. The eleven commands

This section describes the original five; the sixth, `record_step` (`skp/0.12`), is §10's, the seventh, `save_project` (`skp/0.13`), is §11's, the eighth, `open_project` (`skp/0.14`), is §12's, and the ninth, the tenth and the eleventh, `list_recoverable`, `recover_session` and `discard_recoverable` (`skp/0.18`), are §13's, §14's and §15's.

Every request carries the version literal stated in §4 item 3 (`skp/0` at v0). The host compares it with `==` and refuses anything else
(`skp.version_unsupported`) — see §4 for why nothing richer exists yet. Every response is
`Result<T, SkpError>`; every request and response struct is `#[serde(deny_unknown_fields)]` in both
directions, so schema evolution is impossible without a new version string.

### `open_dataset`

```
{ skp, path: String, cancel_key: String,
  crs_assertion: Option<{ identifier: String, definition_json: String }>,
  identity: Option<{ column: String }>, set_aside_file_id: bool }
  →  { dataset: DatasetHandle, session: SessionRef }
```

**`set_aside_file_id` (from `skp/0.16`).** The caller's choice to set aside a single file's own `id` column and open the file on the session tier, identified by row position for this session only (ADR-016, Amendment 3). It is always present, `false` for no choice, and has no default: a request that omits it is refused at deserialize. It is admitted only when the file has a column named `id` that cannot serve, by the checks `open_dataset` makes without a declaration. A column that serves, a declared `identity` beside the choice, and a file with no `id` column are each refused as `engine.identity_set_aside_refused`, and nothing opens. Nothing of the choice is recorded in a project file, a session history or a bundle. Over a file with a top-level column of its own named `file_row_number`, in any ASCII letter case, the choice is refused as `engine.identity_unusable` once the file's own `id` has been refused, because a read of that name returns the column and not the row position.

`path` is UTF-8, absolute, and comes from the OS file picker. The host passes it to the engine's
open as received, without canonicalizing it. A directory, a path carrying `*` or `?`, or a path
carrying `[`, `]`, `{` or `}` at which no file exists, is refused first, as
`engine.identity_ordinal_partitioned_unsupported`; a path carrying `[`, `]`, `{` or `}` at which a
file exists is opened as that one file (observed on Windows; `KNOWN-LIMITATIONS.md` item 20 names
what is not claimed); any other path that is not a file is refused as
`engine.source`, with `EngineError::Source`'s own text. **Cut 1 offered no `crs_assertion` and no
`identity` field** — the remediation flows that use them were cut-2 UI work, and the fields arrived
with the UI that exercises them, not before. **`skp/0.2` (§8) adds both fields to the wire**,
following exactly `viewport_query.bbox_crs`/`filter`'s own discipline (§7.2) as written: `null`
declares "none declared" and the key is always present, never omitted, on anything this codebase
writes; the wire carries no attribution — no `by`, no `at` — the host mints both when it records an
assertion or a declaration (ADR-004 Amendment 4; ADR-024 F-5). *(§7.2's own text goes further and
states an omitted key is a deserialize failure on the **reading** side too; `P0` found — and left
in place, not being P0's fix to make — that a plain `Option<T>` field with no `#[serde(default)]`
does not actually refuse an omitted key under this crate's derive, for `bbox_crs`/`filter` or for
these two new fields alike; see `protocol/skp/tests/fixtures.rs`'s
`omitting_crs_assertion_or_identity_key_is_currently_tolerated_not_refused`.)* Admission of either
value (ADR-015 §4, ADR-016 §3–§7) and the host-minted attribution are P1 work, threaded through
`open_cancellable`; this section states the wire shape `skp/0.2` opened, not that P0 alone admits
anything.

`cancel_key` is a client-minted string (see §3) naming this specific open so `cancel` can stop it
before it returns a handle. **`open_dataset` is cancellable but not progress-reporting** — a named
docs/01 principle-7 shortfall, not a silent gap (§2, C3).

Refusal skp.unknown_dataset: the catalog no longer holds the name at admission. Wire change: an added refusal on open_dataset, the existing code; no message changes shape.
<!-- The refusal above is made in SkpHost::open_dataset's Watching and ChecksOnly arms, at one check under the catalog's read guard, held through the mint and the OpenRecord's insert; close_dataset holds the catalog's write guard across forget_dataset and the name's removal, so those two steps land wholly before the check or wholly after the insert. A close's earlier steps (its OpenRecord removal, its unknown_dataset check, begin_close and the ticket cancel) can run between the check and the insert; the OpenRecord removal after the name's removal drops a record inserted then. None of these interleavings is reachable in the shipped app: the handle is minted from the OS CSPRNG and returned only by this open, and Catalog::names has no product caller. -->

### `describe`

```
{ skp, dataset }  →  DescribeResponse
```

Pure, in-memory, no IO beyond what `Dataset::open` already did, no lease taken, not cancellable
(ADR-006 class 1 — a pure transformation over already-resident state). Fields read an existing
`engine::Dataset` accessor where one exists; `extent` has none (§2, C1), and `coverage` and
`session_end` come from the host's watch and generation state; none of them runs a new query:

**Brought current again, with no literal change (§8's dated note on the live sections): the block
below carries every member the host sends at the literal §4 item 3 states.**

```
source   { path_display, geoparquet_version,
           other_geo_keys: null|{ keys: u32, differs_in: [name], some_unusable: bool } }
           name: "version"|"primary_column"|"encoding"|"geometry_types"|"crs"|"covering"|"bbox"
crs      { identifier, definition_json, source: "file"|"caller_asserted"|"format-rule",
           asserted_by, asserted_at, definition_provenance,
           axis_order, axis_normalization: "none-performed",
           provenance, axis_provenance, display_convention: Option<String>,
           unit: "degree"|"metre"|"other"|"unestablished" }
geometry { column, encoding: "geoarrow.polygon"|"geoarrow.multipolygon"|"geoarrow.point"|
                             "geoarrow.linestring"|"geoarrow.multilinestring",
           declared_types: Option<[String]>,
           coordinate_layout: "interleaved-xy", frame: "authoritative-project-crs" }
identity { source: "file:id"|"mapped:<col>"|"session-ordinal:file_row_number",
           uniqueness: "verified-at-open-full-file"|"declared-not-verified"|"by-construction-within-generation",
           verified_rows: Option<DecU64>, max_value: Option<DecU64>, js_exact: Option<bool>,
           class: "native"|"mapped"|"session-ordinal", session_statement: Option<String>,
           candidate_columns: Option<[String]>, set_aside_column: Option<String> }
schema   [ { name, arrow_type, nullable, projectable, name_in_file: Option<String> } ]
covering_bbox: bool
row_count { basis, value: Option<DecU64> }
extent    { basis: "not-established-at-open", value: null }
license  { license, attribution, redistribution, declares_anything }
sanity   { level: "metadata"|"sample"|"none", reason }
coverage { state: "watching"|"checks-only", reason: Option<String> }
checks   { state: "full"|"degraded", components: ["mtime"|"footer-hash"] }
session_end: "observed-change"|"coverage-lost"|null
```

**`identity.candidate_columns` (from `skp/0.15`).** On the session tier alone (`class` `"session-ordinal"`) it is the engine's candidate list for a declaration: every column whose type `open_dataset` admits as an identity column, less the columns the engine leaves out of the list: a name that holds a comma, a name nothing can address (§8's skp/0.15 entry) and, on an open made by `set_aside_file_id`, the file's own `id` column, in schema order, unranked and unpreselected, and it may be empty. On a native or a mapped identity it is `null`, and the key is always present. It is the same list, from the same engine function, that `engine.identity_unusable` carries in its `candidate_columns` field, less the file's own `id` column on an open made by `set_aside_file_id`. It names what a caller may declare; it is never a declaration and never a recommendation (ADR-016, Amendment 2 and the Note 2026-11-26).

**`identity.set_aside_column` (from `skp/0.16`).** `"id"` exactly when the dataset is on the session tier by the caller's choice (`open_dataset`'s `set_aside_file_id`, ADR-016 Amendment 3), and `null` on every other open, a file with no `id` column included. The key is always present. A client that shows the identity says beside the session statement that this member is set, so that the summary says the user chose row position. On such an open the candidate list is the list a file with no `id` column would carry, and the file's own `id` column is not projected.

**`schema[].name_in_file` (from `skp/0.20`).** The file's own name for this column, where `name` is not it. The key is always present on every row: `null` means that the file's own name equals `name`, byte for byte; an empty text means that the column's name in the file is empty, so a client tests for `null` and never for an empty or falsy value. It is set for top-level columns only: no name inside a struct is on the wire except inside `arrow_type`. `name` stays the bound name and is the only name a request takes (§8's `skp/0.20` entry).

**`source.other_geo_keys` (from `skp/0.21`).** What the open recorded of the file's other `geo` keys beside the first, which is the one the engine reads. The key is always present: `null` where there is nothing to tell, which is every file with one `geo` key and every file whose other keys say the same in all that the engine reads. Otherwise `keys` is the number of `geo` keys in the file, `differs_in` holds each of the seven names at most once, in the order above, over all other keys that can be read, and `some_unusable` is true where at least one other key cannot be used; `differs_in` is not empty or `some_unusable` is true. It carries no text from the file: no metadata text, no column name, no CRS and no parse fault of another key. The names are a closed set: a reader that uses this crate's types refuses another at deserialize; the shell's TypeScript type is checked when the shell is built, not when a reply arrives.

`duckdb_version()` is deliberately **not** in `describe`: it runs a query and can fail on connection
pressure (`ConnectionsExhausted`), which would make a command described as pure able to fail on
resource contention.

> **Dated note, `skp/0.7` (2026-09-29; §10 Amendment 12, wave-2 A2-1).** `schema[].name` is the
> **bound** name — the one DuckDB actually binds a SELECT list entry by (DESCRIBE's own name for
> that position), not always the name its Arrow export would show. A position whose two names
> differ carries a bound name containing U+0000 iff DuckDB's own export truncated it there; that
> name still travels on the wire as its own bytes, JSON-escaped by ordinary serialization, and
> `schema[].projectable` is `false` for it (§9.5's new code).


### `viewport_query`

```
{ skp, dataset, bbox: Option<{xmin,ymin,xmax,ymax: HexF64}>, bbox_crs: Option<String>,
  limit: Option<DecU64>, filter: Option<{ predicate: String, dialect: String }>,
  columns: Option<Vec<String>>, unplaced_rows: bool }
  →  { stream: StreamHandle, expires_in_ms: u32 }
```

Validated against the dataset **before** any handle is minted, so `ViewportCrsMismatch` /
`ViewportCrsUnidentifiable` / `NoCoveringBbox` return synchronously with their full text on the
control plane — never as a data-plane terminal frame arriving after a round trip. `bbox_crs = null`
declares "in the dataset's own CRS" (ADR-015 §7). A `bbox_crs` beside a null `bbox` is not read.
Data never crosses this command: it mints a ticket (ADR-019) and the batches flow on the existing
WebSocket data plane.

**`unplaced_rows: bool` (`skp/0.23`, ADR-038), always present and never defaulted.** `false` is the
request as it was. `true` asks for the rows whose stored bounding box is missing, not finite or out
of order, through one statement over the whole file, with the request's `filter`, `columns` and
`limit`; the stream's clean end is then terminal code 6, which carries the count of rows the file's
geometry decoder refused and whether a row limit stopped the read (the data plane's README). That limit is 100,000 rows handed to the decoder, or the request's `limit` where that is smaller; it does not bound vertices. `true`
asks for no area: with a `bbox` that is not `null` the request is refused as
`skp.unplaced_rows_with_bbox`, after the check that the dataset is open and before the columns, the
filter, a connection or a ticket.

### `cancel`

```
{ skp, handle: String }  →  { state: "requested" | "unknown" | "already_terminal" }
```

`handle` is either a `StreamHandle` or a `CancelKey`. The host tells the two apart by shape: a
well-formed `sh_` handle is looked up among tickets, any other string among in-flight opens, and a
handle found in neither answers `state: "unknown"`; a version mismatch is still refused first. No timestamp, counter or duration in this
response (ADR-004 Amendment 4 — instrument surface is never an SKP field). For a redeemed stream
this reaches the producer's own `CancelToken` (ADR-019's Consequences: the SKP `cancel` call and a
data-plane `TAG_CANCEL` frame converge on the same token); for an unredeemed ticket it marks the
ticket cancelled so a later redemption is refused, closing the cancel-then-redeem race.

The `state` set is closed. Under this version an object whose `state` is outside the three values
is not a cancel response, and no tolerant reader accepts it (§4 item 13). `protocol/skp` refuses
such a value when it deserializes; the shell's TypeScript mirror is a closed union checked at
compile time only, as is every response type there.

### `close_dataset`

```
{ skp, dataset }  →  { cancelled_streams: u32 }
```

Invalidates every unredeemed ticket for the dataset, cancels every live stream, then removes the
name from the catalog. A ticket's registry entry holds the dataset by name, and a live stream holds
no `Arc<Dataset>`; a pool lease in flight keeps the pool alive until it is released.

## 2. Three corrections to the cut brief, made by the architect review

The brief said a successful open "shows schema, bounds, feature count." Two of those three do not
exist as stated:

- **C1 — no `bounds()` accessor exists on `engine::Dataset`.** Bounding box is only ever computed
  per batch on the publish path. `describe.extent` is therefore `{ basis:
  "not-established-at-open", value: null }`, and the canvas fits from the authoritative f64
  coordinates of batches it actually receives — labelled in the UI "extent of features received",
  never "dataset bounds." A dataset-extent operation is named cut-2 work, not a `describe` field.
- **C2 — "feature count" is not always known.** `identity().verified_rows()` is `Some(n)` only under
  `IdUniqueness::VerifiedAtOpenFullFile`; under `DeclaredNotVerified` it is `None`. `describe`
  therefore returns `row_count: { basis, value }`, never a bare integer — the same discipline ADR-016
  §6 already applies to uniqueness ("never the bare word 'unique' as a fact").
- **C3 — `open_dataset` was not cancellable.** `Dataset::open` and its sibling constructors all
  passed a throwaway `CancelToken::new()` nobody else could reach. At docs/07's 5 GB, ADR-016's
  whole-column uniqueness scan inside open is a multi-second uninterruptible operation — an
  unqualified docs/01 principle-7 violation. `engine::Dataset::open_cancellable` (new) exposes the
  cancel token the other constructors already threaded internally but never let a caller hold; the
  host runs `open_dataset` on `spawn_blocking` with the request's `cancel_key` bound to it. Progress
  reporting on open remains absent and is named, not hidden, in §5 item 5.

## 3. Handles and scalar codecs

**Two minting rules, stated so a reviewer can check code against them without re-deriving them:**
the kernel mints a handle wherever holding it authorizes *data to flow*; the client mints a value
wherever its only power is to stop the caller's *own already-authorized* work.

```
DatasetHandle  "ds_" + 32 lowercase hex   kernel-minted, OS CSPRNG
StreamHandle   "sh_" + 32 lowercase hex   kernel-minted, OS CSPRNG, single-use ticket (ADR-019)
CancelKey      client-minted, 1..=64 chars of [A-Za-z0-9_-]
SessionRef     "sr_" + 32 lowercase hex   kernel-minted, OS CSPRNG (skp/0.5, ADR-035 D4)
```

**`skp/0.5`'s third minting rule, stated beside the first two:** the kernel mints a value wherever the value only names a kernel-side session and authorizes nothing, and no command accepts it as input. `SessionRef` is that value. The kernel mints one for every dataset-session generation, from the OS CSPRNG, and never reuses one. For a generation a successful `open_dataset` creates, the reference is handed back exactly once, on `OpenDatasetResponse.session`. For a generation created any other way, no response returns it and no client holds it. Either way it is not looked up, and its only other appearance is on the `dataset_session_ended` event that names the generation it ends (`engine/SOURCE-WATCHER-PREREGISTRATION.md` §2b and Amendment 2; `docs/adr/ADR-035-dataset-session-ended-control-plane-event.md` Decision 4 and its Note 2026-09-25; round 21 item 1, rider (a); round 23, items 2 and 3).

All four are session-scoped and non-persistable. None may be written to disk, logged, or reused
across a process restart — docs/11's ResourceRef model and ADR-016's "stability across reopen" OPEN
block are both unsatisfied, so no handle may address a feature or dataset across sessions.

**One exception, for the app's own session log alone (docs/09, "The session log"):** its lines may
hold a `DatasetHandle` and a `StreamHandle`, so that one stream can be followed when a fault is
looked for. It covers no other file and no other log, and no handle is used again after a restart.
For a `CancelKey` and a `SessionRef` the whole rule stays: neither may be written to disk or logged.

`protocol/data-plane`'s own `OperationId`/`StreamId` are transport-internal instrument identities,
not SKP handles, and are never used to join anything but the harness's own logs off the wire
(ADR-004 Amendment 4's "not forbidden" clause).

**Scalar codecs, strict — a malformed value is rejected, never a best-effort parse:**

- `HexF64` — exactly 16 lowercase hex digits, no `0x`, big-endian `f64::to_bits`. A wrong length or
  case, or a non-finite bit pattern, is rejected by `HexF64`'s deserializer while the request is
  decoded, before any command runs. The host returns no `SkpError` for it; on the Tauri binding the
  shell's client receives an error that is not an `SkpError`, records it as thrown, and rethrows it
  unchanged (`call` in `client.ts`). This is
  ADR-004 amendment 1's control-plane form, applied for the first time in product code — JSON floats
  crossing a webview boundary were measured 1-ULP-unstable in 3/9 runs (spike M4), and a viewport
  edge that drifts by 1 ULP silently changes which features are selected.
- `DecU64` — decimal string. Every `u64` on the control plane (ids, row counts, byte counts) crosses
  this way; **no JSON number ever carries a u64 or a coordinate.** The JS side keeps ids as `bigint`
  and may narrow to `Number` only when `describe.identity.js_exact === true`.
- Ordinary bounded integers (batch counts, `expires_in_ms`) may be plain JSON numbers.

## 4. The mandatory named-deferral list

Every item on docs/10's "the specification must cover" checklist, stated as present or explicitly
absent — a v0 that goes silent on an item is not a smaller spec, it is an unstated one.

1. **Semantic command model** — the five commands above. Nothing else: no `list_datasets`, no `sql`,
   no `style`, no `publish`. The shell's UI reaches publish through its binding-local
   `binding_publish_*` commands, outside SKP. ADR-017's exposure-review completion of 2026-08-17
   discharged its acceptance condition for that UI surface only: SKP, CLI-as-product
   (`publish-bundle` stays developer/test tooling), MCP, plugin, notebook and AI exposure each still
   require their own review.
   **v0.1 (§7 below) does not add a sixth command** — `viewport_query` gains an optional row-filter
   parameter; `sql` stays absent, named absent by ADR-021's own "what this ADR does not decide."
   **`skp/0.6` (§9) adds no command either** — `viewport_query` gains an optional attribute
   projection parameter, on the same shape row-filter's own addition took.
   **`skp/0.12` (§10) adds a sixth command, `record_step`**: it records, in the kernel's session history (ADR-036, Accepted 2026-10-22), a filter or style change that a client has committed, and applies nothing. A command that sets a style stays absent. **`skp/0.13` (§11) adds a seventh command, `save_project`**: it saves the workspace as the project of an open dataset (ADR-036; ADR-006 class 2) and applies nothing either. **`skp/0.14` (§12) adds an eighth command, `open_project`**: it reopens a saved project and opens the dataset it names. **`skp/0.18` (§13 to §15) adds a ninth, a tenth and an eleventh command, `list_recoverable`, `recover_session` and `discard_recoverable`**: they offer a session history that a run left behind, take one into this run (the kernel applies none of its steps) and remove one.
2. **Transport bindings** — one: Tauri invoke, for the eleven commands. **`skp/0.5` adds exactly one
   more binding for exactly one payload**: a Tauri event, `dataset_session_ended`, is the sole
   server-to-client push this spec ever defines (item 7 below). Still no control-plane websocket, no
   stdio, no MCP adapter. **`skp/0.6` (§9) adds no binding** — the projection rides the existing
   `viewport_query` invoke and the existing data-plane WebSocket frame.
3. **Version negotiation** — *"beyond a version field" means, minimally:* every request carries
   `skp: "skp/0"`, compared with `==`. No ranges, no min/max, no capability sets, no per-command
   versions, no downgrade path, no handshake. A client and host that disagree fail on the first call.
   **v0.1 (§7) bumps the compared literal to `skp/0.1`, `==` unchanged** — still no ranges, no
   min/max, no handshake; a v0-only client and a v0.1 host fail on the first call exactly as any two
   disagreeing literals always have here. **`skp/0.2` (§8) bumps the compared literal again, `==`
   unchanged** — still no ranges, min/max, capability set, or handshake. A `skp/0.1` client and a
   `skp/0.2` host fail on the first call. **`skp/0.3` and `skp/0.4` each bumped the compared
   literal again**, and `==` is unchanged. **`skp/0.5` and `skp/0.6` (§9) each bumped the literal
   again in turn, `==` still unchanged**. `skp/0.7` to `skp/0.23` each bumped the literal again in turn
   (§8), `==` unchanged, and the literal the host compares today is `skp/0.23`.
4. **Capability discovery** — none. No `capabilities` command. The client hardcodes v0's eleven
   commands and cannot adapt to a future kernel.
5. **Cancellation and progress** — cancellation: yes, for streams, for `open_dataset`, for `open_project` and for `recover_session` (§2, C3; §12.3; §14.3).
   Progress: data-plane batches only. `open_dataset`, `open_project` and `recover_session` are cancellable but not progress-reporting.
   **v0.1 (§7) adds a named shortfall to this item, not a new gap**: for a filtered scan whose
   predicate matches late, "progress: data-plane batches only" can mean *zero* batches for a long
   time — see §7's own shortfall paragraph.
   **v0.1 scan-progress debt — re-deferred 2026-08-14, with reason, per ADR-021's acceptance
   condition (discharged here, not dropped).** True scan progress for a filtered `viewport_query` —
   any signal that a scan is advancing while no batch has been emitted — is **not** resolved by the
   filter-panel cut. Three reasons. **(1) It is a protocol change, not a client one.** No
   batch-independent carrier exists: `TAG_PROGRESS` is emitted only after a batch is sent
   (`protocol/data-plane/src/adapter_ws.rs`), and item 7 below declares no control-plane
   server→client push at all — so resolving it means new producer-side wire semantics on a data
   plane ADR-021 decision 10 recorded as unchanged, plus a new engine-side instrument. **(2) What
   the quantity *is* has not been decided.** Rows scanned, bytes read, row groups completed, and
   elapsed-since-first-source-row are four different claims with four different costs and honesty
   properties; choosing one is an ADR-class decision (`docs/01` principle 8 — a progress number
   that does not name what it counts is not progress), not an implementation detail. **(3) The
   acceptance condition's own interim ships instead**: indeterminate liveness plus a working
   cancel, both derived client-side from signals that already exist (`TAG_OPEN`, batch arrival,
   `cancel`), with no wire change. **What carries it:** the next SKP version that opens the wire
   for any reason — a `skp/0.2`, or `docs/07`'s 1.0 freeze, whichever comes first; until then this
   item stays on this list, unmet and named. **What may not be claimed meanwhile:** that
   `viewport_query` is progress-reporting (principle 7's progress clause stays unmet for a
   late-matching predicate, exactly as §7.7 states), and no `docs/08` first-pixels figure for a
   filtered scan.
6. **Backpressure** — data-plane credit only (`MAX_INFLIGHT_BATCHES = 4`, unchanged). None on the
   control plane; commands are unqueued, bounded only by the declared ticket/stream ceilings.
7. **Subscriptions and events** — **one named exception, `skp/0.5`**: `dataset_session_ended`, a
   Tauri event carrying `{session, reason}`, emitted at most once per ended dataset-session
   generation (ADR-035 D4). It is not a subscription — there is no way to ask for it and no way to
   turn it off, and no request or response on any of the eleven commands mentions it. No other
   server-to-client push exists on the control plane in any other form.
8. **Error taxonomy** — §5. The existing `engine::EngineError` taxonomy, surfaced verbatim; no new
   error invented, none flattened to a string. **v0.1 (§7) adds eleven `skp.filter_*` codes** to this
   taxonomy — still no new error *invented outside a declared, exhaustive taxonomy*: every one of the
   eleven is named, matched exhaustively with no wildcard arm, exactly this item's own discipline
   applied to predicate admission. **`skp/0.2` (§8) adds two `engine.*` codes** —
   `engine.crs_assertion_identifier_blank` and `engine.crs_assertion_definition_too_large`
   (`limit`/`saw`) — and one structured field, `candidate_columns` on `engine.identity_unusable`.
   Both codes map 1:1 from their `EngineError` variants through `error_of`'s existing no-wildcard
   `match`; no message text changed. **`skp/0.6` (§9) adds six `skp.projection_*` codes and one more
   protocol-level one** (`skp.projection_empty_list`, minted at the SKP boundary rather than through
   `engine::attributes::ProjectionError` — F4), the same no-wildcard discipline applied a third time.
9. **Idempotency** — none. Retrying `open_dataset` opens a second `Dataset` and a second connection
   pool. `cancel`'s idempotence is a property of `CancelToken::cancel` and `StreamState::observe_cancel`
   already keeping the first instant — an accident of two existing implementations, not a mechanism,
   and must not be cited as one.
10. **Stable vs temporary handles** — every handle kind is temporary and session-scoped (§3).
    `SessionRef` (`skp/0.5`) is minted per dataset-session generation (§3's third rule), a value
    kind that is not a handle; never persisted, never published, never logged, and does not survive
    a reopen. No stable resource URI; the publish path's `spatial://dataset/<name>` is not reachable
    here.
11. **Authentication and authorization** — none on the control plane beyond "only this shell's own
    webview can invoke it." No capability grants, no principals. The data plane keeps its existing
    session token, origin check and loopback bind, unchanged.
12. **Distributed tracing** — forbidden as a field, permanently, by ADR-004 Amendment 4. Instrument
    surface joins off the wire, by identities that already exist.
13. **Schema evolution** — none. `deny_unknown_fields` both directions; any field change is a new
    version string, not a tolerant reader. **v0.1 (§7) is exactly one instance of this rule being
    exercised**, not an exception to it: `viewport_query`'s new `filter` field shipped together with
    the `skp/0.1` version bump, every fixture on both sides of the wire updated in the same commit
    (`CUT-STATE.md` P1) — a tolerant reader was never introduced.

    **`skp/0.2` (§8) is the second instance of this rule, and the first assembled across several
    commits.** Its field set grew after the literal was bumped (P2's `CrsInfo.definition_provenance`,
    P3c's two codes and `candidate_columns` refinement). That is **assembly of one unreleased
    version, not evolution of a released one**, and it is permitted only under all four of: (i) the
    literal has never been merged to `main` and appears in no persisted artifact — no bundle
    manifest, audit record or project file carries an `skp` version string; (ii) every addition is
    recorded in that version's own §8 entry **before** merge; (iii) both-side fixtures in the same
    commit as each addition; (iv) **the version freezes at merge** — any later change is a new
    literal. Condition (iv) is what makes (ii) load-bearing: the §8 entry is the version's full
    field set, and after merge it is a historical record, not a growing one. **`skp/0.4` is a
    further instance of this rule**, and it freezes at merge exactly as `skp/0.2` and `skp/0.3` did.

    **`skp/0.5` was assembled across several commits, and condition (iii) did not hold for one of
    them**: one commit changed the Rust-side literal and fixtures, and the TypeScript side followed
    in a later commit (`engine/SOURCE-WATCHER-PREREGISTRATION.md` §10, Amendment 5 item 2). It is
    therefore not an instance of this rule. Its whole field set is §8's `skp/0.5` entry, and it
    freezes at merge as `skp/0.2` through `skp/0.4` did.

    **`skp/0.6` was assembled across several commits, and condition (iii) did not hold for one of
    them**: `2963021` added `columns`, `projectable` and the new error fixtures, with the Rust
    fixture test, under the unchanged `skp/0.5` literal (its commit message states, in paraphrase,
    that the literal stays `skp/0.5` there and that the bump follows with both sides' fixtures), and
    the TypeScript fixture test followed in `6cd1764`, the commit that bumps the literal with both
    sides' fixtures. Fixtures changed again after the bump, in `9348a40` (the populated `columns`
    request fixture, with both sides' fixture tests) and `5358ff6` (the `skp.projection_empty_list`
    error fixture's message). It is therefore not an instance of this rule. Its whole field set is
    §8's `skp/0.6` entry, and it freezes at merge as `skp/0.2` through `skp/0.5` did.

**Also named absent:** a conformance suite. `protocol/data-plane/tests/candidate_a.rs` and
`kernel/tests/end_to_end.rs`'s H1–H7 assertions are the seed material a future docs/08 conformance
suite will draw on — v0 has no such suite today and may not be described as having one.

## 5. Error taxonomy

```rust
pub struct SkpError { pub code: String, pub message: String, pub fields: BTreeMap<String, String> }
```

- `message` is `EngineError`'s own `Display` output, verbatim — that text is the refusal UX the cut
  brief asks for.
- `code` is `engine.` + the variant name in snake_case (`engine.crs_undeclared`,
  `engine.axis_order_unsupported`, `engine.identity_unusable`, …) for every `EngineError` variant, or
  `skp.` for a protocol-level refusal (`skp.version_unsupported`, `skp.cancel_key_in_use`,
  `skp.too_many_pending_streams`, …).
- `skp.unplaced_rows_with_bbox` (`skp/0.23`, §1 `viewport_query`) is minted at the SKP boundary, with no fields.
- `skp.unknown_handle`, `skp.malformed_hex_f64` and `skp.bbox_not_finite` are reserved and not
  produced at `skp/0.x` (§3 for `HexF64`, §1 `cancel` for an unknown handle).
- `fields` carries that variant's own named fields as strings (`declared`, `asserted`, `column`,
  `detail`, `limit`, `saw`, …), so a client can build UI without parsing `message`.
- **The mapping is one exhaustive `match` with no wildcard arm** (`kernel/src/skp.rs::error_of`). A
  new `EngineError` variant fails the build until it is mapped — a wildcard here is exactly how a
  typed refusal degrades into "failed", which is the one thing this cut refuses to let happen.

## 6. What this is not

Not SKP v1. Not a conformance suite. Not a capability-discovery protocol. Not a stable-handle
system. Not an authentication model. Every one of those is named above rather than silently
missing, per docs/01 principle 8 — "no numbers, no claim" applied to specification completeness as
much as to performance.

See `docs/adr/ADR-019-control-plane-admission-tickets.md` for how `viewport_query`'s ticket reaches
the data plane, and `docs/adr/ADR-001-frontend-stack.md`'s 2026-08-09 amendment for the shell's
frontend framework decision this document assumes but does not itself make.

## 7. v0.1 — a row filter on `viewport_query`

**Appended 2026-08-13. §§1–6 above are the original v0 text, unrewritten** (except the five §4 items
marked above — items 1, 3, 5, 8, and 13 — each carrying its own short v0.1 note in place rather than being rewritten wholesale) —
this section is additive. **ADR-021 was accepted 2026-08-13** (carrying a human acceptance
condition — the filter-panel liveness/cancel obligation; see that ADR's Status line), so this
section documents an accepted SKP v0.1 surface. It was written and merged ahead of that acceptance
under already-accepted ADR-004's license, the ADR-019/ADR-020 precedent; that "ahead of acceptance"
standing is now historical.

### 7.1 Version

`skp` is now compared against `"skp/0.1"`, still with a plain `==` (§4 item 3, updated above) — no
richer negotiation was added, `deny_unknown_fields` stays on every derived struct in both directions,
and every fixture on both the Rust and TypeScript sides of the wire was updated in the same commit
that bumped the literal (`CUT-STATE.md` P1). `skp/1` stays RESERVED, for docs/07's 1.0 freeze.

> **Dated note (2026-10-11; no literal change).** The literal has been bumped since; §4 item 3
> states the current one.

### 7.2 The wire shape

```
{ skp, dataset, bbox: Option<{xmin,ymin,xmax,ymax: HexF64}>, bbox_crs: Option<String>,
  limit: Option<DecU64>, filter: Option<{ predicate: String, dialect: String }> }
  →  { stream: StreamHandle, expires_in_ms: u32 }
```

`filter` is the only change to `viewport_query`'s request; the response is untouched, and `describe`
is untouched too — it stays the pure, in-memory, no-IO command §1 describes, with nothing to say
about a filter that only ever attaches to a stream request. **`filter: null` declares "no filter,"
never an absent key** — exactly `bbox_crs`'s own discipline: the field carries no
`#[serde(default)]`, so a request that omits the `filter` key entirely is a deserialize failure, not
a tolerated omission, and a present `Option<Filter>` with `None` still serializes to JSON `null`.
*(See the correction below.)*

> **Correction, 2026-08-18 (admission-remediation cut, architect re-review).** The sentence above is
> wrong about the **reading** side and has been since v0.1: a plain `Option<T>` struct field is
> deserialized as `None` when its key is absent, with or without `#[serde(default)]`, so an omitted
> `bbox_crs`, `filter`, `crs_assertion` or `identity` key is **tolerated as "none declared", not
> refused**. Documented by
> `protocol/skp/tests/fixtures.rs::omitting_crs_assertion_or_identity_key_is_currently_tolerated_not_refused`.
> What *is* true and is tested on both sides: **nothing this codebase writes ever omits the key** —
> `None` serializes to explicit `null`. Omitted and `null` mean the identical thing for all four
> fields, and the `==` version literal, not field presence, is what refuses a mismatched client.
> **Named absent, per §4's own discipline:** a wire-required-key mechanism, applied uniformly to
> every optional field on the wire. Not built here; §6's "no claim without the thing" applies to
> this spec's own sentences, which is why this correction is appended rather than the finding being
> left to a test comment.

`dialect`'s one admitted value is `"duckdb-expr/0"` (`FILTER_DIALECT_DUCKDB_EXPR_0`,
`protocol/skp/src/v0/commands.rs`) — any other value is refused by `Filter::new` at construction and
at deserialization alike, before the predicate text is ever looked at. A second dialect, if one is
ever added, gets its own version string; none exists in v0.1.

`predicate` is a single boolean **expression** — never a statement, never a `SELECT` (§7.3).

### 7.3 The SQL contract

A boolean expression in the declared dialect, composed by the host, verbatim, into the query it
already builds. **Never** a whole SQL statement, and **never** a derived-dataset handle: docs/11's
ResourceRef model and ADR-016's reopen-stability question are both unsatisfied, so a filtered result
is a shaped version of one `viewport_query` request, not a new addressable resource.

**Composition rule, stated as a string and tested as one** (`engine/src/stream.rs::build_sql`, its
own `filter_composition` test module):

```
WHERE (<predicate verbatim>) AND <bbox> [AND <ranges>]
```

Exactly two transformations, both mechanical: one added paren pair around the predicate text (never
rewritten, normalized, or case-folded on the way in or out), and the predicate placed **leftmost** —
every condition the query plan itself contributes (the bbox comparison, and any experimental
`FilterPlan` range predicate) is `AND`-appended after it, never before. With no bbox and a filter
present, the predicate is the entire `WHERE` clause.

**Namespace**: `describe.schema` minus the geometry column minus any column whose type is not
admitted for filtering (`engine::attributes::admit_attribute_type`) — an unqualified name; this
predicate never names a table.

> **Dated note, `skp/0.6` (2026-09-26; ADR-021's Note 2026-09-24; round 17 item 3).** The gate this
> namespace rule cites was widened by Brief B stage B1 (§9): `Float32` is now filterable
> (`duckdb_type_name` maps it to `REAL`), and a dictionary-encoded column is **excluded from this
> namespace by name**, whatever its value type, even though the same gate now admits it for a live
> **projection**. A predicate naming a dictionary-encoded column is refused
> `skp.filter_column_not_filterable`, `reason` stating the encoding — no new filter code. This note
> amends this section's rule in place; it does not restate §7's own text elsewhere.

> **Dated note, `skp/0.7` (2026-09-29; §10 Amendment 12, wave-2 A2-1).** A column whose bound name
> does not round-trip through this engine's own admission (DuckDB's Arrow export truncated it at
> U+0000, or the name itself carries U+0000) is **left out of this namespace** — no comparison
> distinguishes it from a name that does, so it never reaches a surrogate at all. A predicate that
> references one by name is refused `skp.filter_column_not_filterable`, `reason` naming the fact;
> no new filter code. This note amends this section's rule in place.

> **Dated note, `skp/0.22` (2026-12-25; ADR-021's Note 2026-12-25).** A column of Arrow type
> `Date32` is **left out of this namespace by name** (`filterable_column_type`), as a
> dictionary-encoded column is. A predicate that references one, unless it is refused first for another
> reason, is refused `skp.filter_column_not_filterable`, `reason` the text a date has always had; no
> new filter code. This holds until a later note says otherwise.

> **Dated note, no literal change (2026-12-26; ADR-021's note of that date).** A `Date32` column is in this namespace, with the type `DATE`. Step 1's note, which left it out, holds no longer. A dictionary over dates stays out, as every dictionary-encoded column does. `Date64`, timestamps and times of day stay refused by type.

### 7.4 Admitted constructs and the refused-by-name list

**Admitted**: column references (one unqualified name per reference), literals (dollar-quoted
strings included — DuckDB's parser lowers `$$...$$` to the identical node a `'...'` literal
produces, so there is nothing left to refuse by construct name once parsed), `AND`/`OR`
conjunctions, every `=`/`<`/`>`/`<>`/`<=`/`>=` comparison, `BETWEEN`, `IN` with a **literal** list,
`NOT`, `IS [NOT] NULL`, the four basic arithmetic operators (`+ - * /`), and `LIKE`/`ILIKE` with a
**literal** pattern (the second operand must itself be a constant, never a sub-expression).

**Refused, by name**: `CAST`, any subquery (`(SELECT ...)`, `x IN (SELECT ...)`), any bind
parameter (`?`, a named placeholder), a star expression, and every function call **except** the two
small, named sets just above — `read_csv`, `random()`, and every other scalar or table function
alike. **The construct allowlist is a docs/09 security boundary, not taste**: the no-subquery,
no-function-call rules are what stop a "read dataset A" grant from becoming "read any local file" via
`read_csv` reached through a filter predicate. The walker is allowlist-shaped throughout — an
unrecognized construct is always the final, unconditional-refusal arm, never a silent pass
(`engine/src/predicate.rs`).

> **Dated note, `skp/0.8` (2026-09-30; ADR-021's Note 2026-09-30; `engine/
> FILTER-BIND-COERCIONS-PREREGISTRATION.md`).** The admitted constructs above are also subject to
> stage 3's type rules (§7.6). `/` is floating-point division in the float type the binder chooses,
> as ADR-021's Note 2026-09-30 declares. No construct is added or removed.

> **Dated note, no literal change (2026-12-26; ADR-021's note of that date).** `CAST` stays refused by name but for one form: a cast, not a `TRY_CAST`, of a text constant to `DATE`. The text is four digits, two and two, joined by hyphens, with a year from 0001 to 9999 and a day that exists. The parsed node is checked, not the spelling. `DATE '2024-03-15'`, `CAST('2024-03-15' AS DATE)` and `'2024-03-15'::DATE` give that node, and so do a date written like a call, as in `date('2024-03-15')`, `TREAT('2024-03-15' AS DATE)` and `CAST('2024-03-15' AS SETOF date)`. A schema name before `date` is dropped unread in a call and in `TREAT`; in a cast the binder refuses one in which it finds no such type. The parser also drops words and clauses inside or after the call, what else stands round `DATE` in `TREAT`, and `SETOF`. A dropped part is ignored and no message says so. The refusal of every other function call and of every subquery therefore holds of the parsed tree, not of the text. A dropped part counts toward `skp.filter_too_long` and not toward `skp.filter_too_deep`. Such a date may stand where a literal may, also as a member of an `IN` list, but not as the pattern of `LIKE` or `ILIKE`. A text outside the form is refused with `skp.filter_construct_not_admitted`, and the message says how a date is written. A date is compared with a date or with NULL and with nothing else (§7.6).

### 7.5 Refusal taxonomy — eleven `skp.filter_*` codes

Exhaustive, no wildcard arm, mapped field-for-field from `engine::predicate::FilterError`
(`kernel/src/skp.rs::filter_error_of`) — exactly §5/§4 item 8's own "no wildcard arm" discipline,
applied to predicate admission.

| Code | Fields |
|---|---|
| `skp.filter_unparsable` | `detail` |
| `skp.filter_not_a_single_expression` | `statements` |
| `skp.filter_construct_not_admitted` | `construct` |
| `skp.filter_unknown_column` | `column` |
| `skp.filter_column_not_filterable` | `column`, `reason` |
| `skp.filter_identity_alias_ambiguous` | `column`, `source_column` |
| `skp.filter_not_boolean` | `inferred_type` |
| `skp.filter_too_long` | `limit`, `saw` |
| `skp.filter_too_deep` | `limit`, `saw` |
| `skp.filter_rejected_by_binder` | `detail` |

`skp.filter_identity_alias_ambiguous` is refused when the dataset's identity is mapped from a
column other than `id` (ADR-016 §3; `open_dataset`'s `identity`, §1) and the file also carries its
own column named `id`, whatever that column's type: a predicate naming `id` cannot say whether it
means the wire identity or the file's column. Any client that declares an identity on
`open_dataset` for such a file reaches it; proven through the host by
`kernel/tests/skp_admission_remediation.rs::a_declared_identity_beside_the_files_own_id_refuses_a_filter_naming_id_as_ambiguous`. *(Corrected 2026-10-10: this paragraph called the
code unreachable from any product entry point. That stopped being true when the
admission-remediation cut (`skp/0.2`) threaded `open_dataset`'s `identity` into the engine.)* From
`skp/0.16` it is also refused on a session-tier open made by `set_aside_file_id` (§1), whose identity
is the row position and whose file carries its own `id` column: `source_column` is `file_row_number`
and the message says the dataset is identified by row position for this session.

> **Dated note, `skp/0.8` (2026-09-30; `engine/FILTER-BIND-COERCIONS-PREREGISTRATION.md`).** One
> row, `skp.filter_type_not_admitted` | `construct`, `operand_types`, `reason`, followed by the
> five `reason` values: `text_with_non_text`, `boolean_conversion`, `literal_out_of_bounds`,
> `conversion_can_fail`, `conversion_rounds`. The heading above stays as it is.

> Note 2026-11-05 (no literal change): `skp.filter_dialect_unsupported` is struck from §7's refusals. No host produced it: a dialect other than the one literal fails at deserialization as a shape error, before any code of this kind is chosen. skp/0.12 stands; no fixture changes.

> **Dated note (2026-12-25; no literal change).** The `message` of `skp.filter_unknown_column` says more in one case: where the file itself holds a column of the name given in `column` and that column is read under another name, the message gives the name it is read under, or, for several such columns, at most three of those names and how many more there are. The code, the field `column` and the message in every other case are unchanged. A client reads the same pairs from `name_in_file` in `describe`'s `schema`, not from the message.

> **Dated note, no literal change (2026-12-26).** An entry of `operand_types` can read `DATE`, alone or followed by ` literal`, and `inferred_type` can read `Date32`. No code, field or `reason` value is added.

### 7.6 Three-stage admission, pre-lease and pre-mint

`AdmittedPredicate::admit` (`engine/src/predicate.rs`) runs three named stages, on `spawn_blocking`,
before `kernel/src/skp.rs::viewport_query` leases a stream connection or mints a ticket — a refused
predicate returns synchronously and typed, exactly §1's `viewport_query` entry already states for
`ViewportCrsMismatch`/`ViewportCrsUnidentifiable`/`NoCoveringBbox`, never as a data-plane terminal
frame arriving after a round trip:

1. **Structural admission** — DuckDB's own parser (`json_serialize_sql`, the predicate bound as
   `CAST(? AS VARCHAR)`, never string-concatenated into the query text). **Never a hand-rolled SQL
   lexer** — a second SQL grammar is not admitted. The returned expression tree is walked against
   the declared allowlist (§7.4).
2. **Namespace admission** — every column name the walk collected is checked against the dataset's
   resident schema (§7.3's namespace rule).
3. **Bind admission** — the predicate is prepared against a zero-row, typed surrogate relation built
   from the admitted namespace (`CAST(NULL AS ...)` literals only, no file I/O), and its inferred
   type is asserted `BOOLEAN`; an implicit int-to-bool (or any other) coercion is refused rather
   than silently accepted.

> **Dated note, `skp/0.8` (2026-09-30; ADR-021's Note 2026-09-30; `engine/
> FILTER-BIND-COERCIONS-PREREGISTRATION.md`).** Stage 3's refused coercion is the class ADR-021's
> Note 2026-09-30 defines. After the surrogate prepare and the BOOLEAN check above, the engine
> types the admitted tree and refuses anything outside the admitted class as
> `skp.filter_type_not_admitted`. A binder refusal keeps `skp.filter_rejected_by_binder`.

### 7.7 Named shortfall

A selective predicate over a large file can emit **no batches for a long time**. Progress on
`viewport_query` is data-plane-batches-only (§4 item 5) — there is no other progress signal a
filtered scan can emit — so principle 7's progress clause is **unmet** for a filtered scan whose
predicate matches late, and docs/08's first-pixels budget is **structurally unreachable** for such a
predicate: there is nothing to measure "first pixels" against until a matching row is found. Not
papered over. *(Re-deferred 2026-08-14 with reasons per ADR-021's acceptance condition — see §4
item 5's dated entry; the filter panel ships the condition's own interim: indeterminate liveness +
a working cancel, no wire change.)*

### 7.8 Data plane

**Unchanged, empty diff.** The predicate rides the ticket mint (§7.2 above, §1's existing
`viewport_query` entry); `TAG_START` stays ticket-only (ADR-019); nothing under
`protocol/data-plane/` changed for this feature.

Full design, consequences, and the security property this carries:
`docs/adr/ADR-021-row-filter-on-viewport-query.md` (**Accepted 2026-08-13**, carrying the human's
filter-panel liveness/cancel acceptance condition — see that ADR's Status line).

## 8. Change log

**Append-only from here down.** Each entry records what a version bump changed; **earlier entries
are never rewritten**, only added to below. §§1–7 above stay the live, current-shape description of
the protocol (updated in place where a version note says so, per each section's own discipline);
this section is the dated history of how it got there.

### skp/0.2 — admission-remediation cut, P0 (2026-08-18)

- **`open_dataset` gains two optional members**: `crs_assertion: Option<{ identifier: String,
  definition_json: String }>` (ADR-015 §4 — a caller-asserted CRS, admitted only over a file
  declaring none) and `identity: Option<{ column: String }>` (ADR-016 §3–§7 — a caller-declared
  identity column). Both follow `bbox_crs`/`filter`'s discipline as written (§7.2): `null` is a
  present, explicit "none declared"; `deny_unknown_fields` stays on both directions; no new
  command. The wire carries no attribution — no `by`, no `at`, no timestamp, no username — the
  host mints `by`/`at` when it records either (ADR-004 Amendment 4; ADR-024 F-5); that minting is
  P1 work, not this version bump.
- **`engine.identity_unusable`'s refusal payload gains `candidate_columns`**: the file's 64-bit
  integer columns (`Int64` and `UInt64` only), in schema order, unranked and unpreselected — no
  scoring, no "looks like an id" guess (ADR-016 §3's "declared, never inferred" extended to the
  candidate list itself). Carried as a comma-joined string in `SkpError.fields.candidate_columns`
  (the envelope has no list shape — §5). `EngineError::IdentityUnusable`'s `Display` text is
  unchanged, byte-for-byte, from `skp/0.1` — the walkthrough verbatim message and an E2E assertion
  both depend on that text staying exactly what it was; the new data rides only in the structured
  field.
- Every fixture on both the Rust (`protocol/skp/tests/data/*.json`, `protocol/skp/tests/fixtures.rs`)
  and TypeScript (`frontends/shell/src/skp/__tests__/fixtures.test.ts`) sides of the wire was
  updated in this same commit, per §4 item 13's own discipline, applied again.

**P2 addendum (2026-08-18, appended — the P0 bullets above are unchanged):** `skp/0.2` also adds
`definition_provenance: Option<String>` to `CrsInfo` on the `describe` **response** (`Some` only
for a caller-asserted CRS: `catalog:<id>@sha256:<12-hex>` or `pasted`, host-derived by exact
content hash of the supplied definition — never wire-carried, ADR-026 implementation note). This
field is part of the same `skp/0.2` this cut is still assembling on one branch — no `skp/0.2`
reader was ever released without it, so §4 item 13's no-tolerant-reader rule is not engaged
between released implementations; it IS engaged in spirit, which is why this addendum exists: the
version's record must list its full field set. Both-side fixtures updated in the same commit
(P2). Flagged for the cut's architect re-review alongside the §7.2 prose finding above.

**P3c addendum (2026-08-18, appended):** `skp/0.2` also picks up three refusal-shaping corrections
from the P0–P3 reviewer gate's SHOULD-FIX findings, host side:

- **Two new typed refusal codes on `open_dataset`**, both checked on the caller's CRS assertion
  before anything about it is parsed: `engine.crs_assertion_identifier_blank` (SF3 — an
  empty-or-whitespace-only `identifier` no longer admits as a nameless caller-asserted CRS that
  would otherwise flow, unnamed, into `describe` and a published bundle's `crs_identifier`) and
  `engine.crs_assertion_definition_too_large` (SF4 — `fields.limit`/`fields.saw`, both decimal
  byte counts). Both map 1:1 from `EngineError::CrsAssertionIdentifierBlank` /
  `EngineError::CrsAssertionDefinitionTooLarge` via `kernel/src/skp.rs::error_of`'s existing
  no-wildcard discipline.
- **`definition_json` on a caller's assertion is now bounded** at `MAX_CRS_DEFINITION_BYTES`
  (`engine/src/crs.rs`, 65 536 bytes) — checked host-side before the text is ever parsed as JSON,
  and mirrored client-side (`frontends/shell/src/admission/crsAssertionState.ts`, same constant
  value, comment naming the Rust source of truth) so an over-bound paste is never even sent: the
  multi-MB `invoke` serialization the check exists to avoid runs on the webview UI thread
  regardless of which side ultimately refuses it.
- **`candidate_columns` (the comma-joined field on `engine.identity_unusable`, `skp/0.2`'s own P0
  bullet above) now omits any column whose name itself contains a comma** (SF6 —
  `engine::identity::candidate_identity_columns`). A comma-joined wire field cannot carry such a
  name without becoming indistinguishable, once the shell splits on `,`, from two candidates that
  do not exist. The omission is scoped to this *offered* list only: such a column stays fully
  declarable — typed, uniqueness-checked, and usable as `identity.column` — by a caller who names
  it directly, unaffected by its absence from the candidate list.

No new command, no wire field removed, no existing field's shape changed. Both-side fixtures
(`protocol/skp/tests/data/*.json` / `protocol/skp/tests/fixtures.rs` and
`frontends/shell/src/skp/__tests__/fixtures.test.ts`) gain one new populated `describe` response
fixture (SF10 — `v0-describe-response-caller-asserted`, `source: caller_asserted` with
`asserted_by`/`asserted_at`/`definition_provenance` all populated together, the shape no existing
fixture exercised). Flagged for the cut's architect re-review alongside the P2 addendum above.

**CONFIRMED, 2026-09-02 — re-deferral of §4 item 5's scan-progress debt
(`DECISIONS-PENDING.md`'s resolved entry 9).** §4 item 5's dated 2026-08-14 entry parked the true-scan-progress
debt on "the next SKP version that opens the wire for any reason — a `skp/0.2`, or `docs/07`'s 1.0
freeze, whichever comes first." This version, `skp/0.2`, is that version: it opens the wire (the
two `open_dataset` fields above), so item 5's carrier clause fires. The debt is explicitly
re-deferred again, with the same three reasons item 5 already gives — **(1)** no batch-independent
data-plane carrier exists (`TAG_PROGRESS` still fires only after a batch, and this cut touches no
data-plane frame); **(2)** what the quantity *is* — rows scanned, bytes read, row groups completed,
elapsed-since-first-source-row — remains undecided and is an ADR-class question, not an
implementation detail; **(3)** the interim the acceptance condition asked for already shipped
(indeterminate liveness + a working cancel, client-derived, no wire change) — plus a **stronger
carrier than last time**: the quantity question is filed as its own Proposed-with-open-decision
ADR — **ADR-029** (filed 2026-09-02, the ADR-023 pattern), due before `docs/07`'s Prototype
exit, so "the next version" can no longer roll over silently. **This clause descends from
ADR-021's human acceptance condition, and the human has confirmed it, 2026-09-02** — this text is
**merged as discharged**, no longer flagged. See `DECISIONS-PENDING.md`'s resolved entry 9.

**P6 architect re-review (2026-08-18, appended):** the cut's scheduled merge-gating architect
re-review returned **pass with notes** and ruled on this entry's three flagged questions: (1) §7.2's
omitted-key prose is corrected (see §7.2's appended correction), not hardened — ADR-021's accepted
text is not contradicted, only this spec's own sentence was; a wire-required-key mechanism is now a
§4 named-absent item. (2) Host-derived `definition_provenance` is blessed as built — the F-5 form
applied to a provenance record, exact-byte bookkeeping that nothing branches on; the `pasted`
naming question goes to ADR-026's acceptance (DECISIONS-PENDING entry 10), not this review.
(3) The within-version assembly is blessed under §4 item 13's appended four-condition rule —
**`skp/0.2` freezes at merge**; its §8 entries above are its full field set. The re-deferral
above is now **CONFIRMED** (2026-09-02, entry 9) — this review had no standing over a clause
descending from the human's ADR-021 acceptance condition, and did not decide it; the human did.

**Entry-30 addendum (2026-09-03, appended): `definition_provenance`'s no-definition value.**
Per the human's entry-25 ruling and its entry-30 corollary, an assertion carrying no definition
at all (the CLI `--assert-crs` route, `definition_provenance(None)`) now records
**`none-supplied`** instead of `pasted` — the old value asserted an action that never happened;
the new one records only the observed non-supply (no hash, no catalog comparison ever ran).
`pasted` is retained, unchanged, for the supplied-but-not-catalog-identical case (entry 25's own
ruling). **Versioning disposition, RULED 2026-09-04 — `skp/0.2` stands, no bump.** The human's
rule, applied: a new value in an EXISTING key's domain rides the current version as a value-domain
widening (a new KEY would force `skp/0.3`). `none-supplied` is exactly the former — the
`definition_provenance` field (key) already exists in `skp/0.2`'s `CrsInfo`; only the set of
strings it can return widens, from {`catalog:…`, `pasted`} to add `none-supplied`. No field is
added or removed, and nothing branches on the value (the F-5 form's own "exact-byte bookkeeping"
blessing above). This is the **same shape as DECISIONS-PENDING entry 6** (the
`ApprovalRoute::ShellDialog` value-domain widening of the `spatial-audit/1` audit format,
APPROVED 2026-09-02), and it carries **entry 6's own expiry clause, restated not weakened**: the
widening-rides-the-version license holds only while no external reader of `skp/0.2` exists (a
dated fact — pre-ADR-009, repo private); the moment such a reader exists, a value-set change of
this class is a compatibility event that a version bump must carry. Until then, `skp/0.2` stands.

### skp/0.3 — Brief A (admission and session lifecycle), P3 (2026-09-15)

**The version's FULL field set, as §8's own discipline requires — every field `skp/0.3` adds, in
one list. Nothing below rewrites an earlier entry.**

`describe` **response** gains six members: four are Brief A's settled boundary 9 by name, one is
the P2-licensed display-convention carrier, and one is boundary 9's sanity level as its own object.

- **`crs.provenance: String`** — boundary 9's `crs.provenance`. How this dataset's CRS was
  established: `"crs:declared"`, `"crs:asserted"`, `"crs:format-default"`. A recorded fact and never
  a judgement; it says nothing about whether the file's producer conformed to the rule that was
  read. Two format-rule routes stay distinguishable at sight, deliberately: an absent `crs` key and
  a declared lat-first CRS reach the *same* real-world CRS by different routes and a single line
  would collapse two different facts.
- **`crs.axis_provenance: String`** — boundary 9's `axis.provenance`. How the **data's** axis order
  was established: `"axis:declared"` or `"axis:format-override"`. The definition's own declared
  order is retained engine-side as a recorded fact and is never discarded.
- **`crs.display_convention: Option<String>`** — the **P2-held carrier, closed here at P3** rather
  than carried silently. `Some` exactly for a geographic-degrees dataset, carrying
  `spatial_engine::GEOGRAPHIC_DISPLAY_CONVENTION` verbatim from the Rust constant so that no client
  retypes it. A display statement only: no coordinate value is transformed by anything in this
  engine and `axis_normalization` stays `"none-performed"`.
- **`identity.class: String`** — boundary 9's `identity.class`: `"native"`, `"mapped"` or
  `"session-ordinal"`.
- **`identity.session_statement: Option<String>`** — boundary 9's session-tier statement, `Some`
  exactly for `"session-ordinal"`, carrying `spatial_engine::SESSION_IDENTITY_STATEMENT` verbatim.
- **`sanity: { level: String, reason: String }`** — boundary 9's sanity-check level. `level` is
  `"metadata"`, `"sample"` or `"none"`; `reason` is what the level was decided from. **A sanity
  check convicts, never confirms**: no value here says a file passed, is valid, or was verified,
  and `"none"` means *not checked*.

Three new typed refusal codes on the `engine.` namespace (SKP-V0.md `:266`'s `engine.` +
variant-name rule, unchanged), each carrying `detail` in `SkpError.fields`:

- **`engine.source_changed`** — the structural descriptor differs from the one this dataset opened
  against. `detail` names **every** component that differed (`{size, mtime, footer-length,
  footer-hash}`), because no mutation fixture isolates a single component and an assertion is exact
  only if the refusal enumerates them. Its message carries boundary 4's limitation in that
  boundary's own words: the check does not establish snapshot consistency, cannot detect every
  in-place modification, and may detect a change during a query only after that query has finished
  reading.
- **`engine.identity_ordinal_partitioned_unsupported`** — the path is read as a folder or a
  pattern, not as one file (boundary 7): refused before any identity is read, whether or not an
  identity column is declared. No file-list or packing contract is introduced by it.
- **`engine.internal_inconsistency`** — a retype, not a new failure: the provenance-arm
  contradiction in `dataset::open_inner` used to arrive as `engine.source`, telling a caller its
  file was unreadable when the contradiction is in this tree's own record.

Beside them, on the publish surface and **not** an SKP `engine.` code:
`publish.geographic_crs_not_publishable` (boundary 8, also held at P2 and closed here) — a
geographic-degrees dataset refuses at preflight, by name, before any write, reusing ADR-025's
refuse-typed-at-preflight pattern.

**What `skp/0.3` deliberately does NOT add.** No generation value crosses the wire in either
direction, on `describe` or anywhere else (boundary 9;
`engine/ADMISSION-PREREGISTRATION.md` §13 D). The dataset-session generation is minted per open,
lives in kernel and client state, and is never persisted and never published; generation attribution
rides the **existing** ticket, and the client mirrors it by live-ticket set rather than by value. A
fixture test asserts the absence on the serialized document rather than by inspection. **`protocol/data-plane/`
has an empty diff for this version.**

Mechanics, the `skp/0.2` precedent followed exactly (`:456-486`): one literal bumped once on Brief
A's branch; plain `==` comparison retained (`kernel/src/skp.rs`'s `check_version`);
`deny_unknown_fields` kept both directions; every fixture on both the Rust
(`protocol/skp/tests/data/*.json`, `protocol/skp/tests/fixtures.rs`) and TypeScript
(`frontends/shell/src/skp/__tests__/fixtures.test.ts`) sides of the wire updated in this same
commit. While `skp/0.3` is unmerged, further additions to it are **appended addenda to this entry**,
the `skp/0.2` P2/P3c addendum precedent. Once Brief A merges to `main`, `skp/0.3`'s field set is
closed and the next brief bumps to `skp/0.4`. **`skp/1` stays RESERVED** and must not be used for
any interim version.

**P3 gate-fix addendum (2026-09-16, appended — the entry above is unchanged).** Three corrections
and one value-domain widening, all still inside `skp/0.3` while it is unmerged (this entry's own
"further additions to it are appended addenda", the `skp/0.2` P2/P3c precedent).

- **Correction to this entry's own first line.** It read "gains five members" and then listed six.
  Six is right: `crs.provenance`, `crs.axis_provenance`, `crs.display_convention`,
  `identity.class`, `identity.session_statement` and `sanity`.
- **`crs.source` gains a third value, `"format-rule"` — a value-domain widening of an existing key,
  not a new key.** The human's ruling of 2026-09-16 (`DECISIONS-PENDING.md` RULED 2026-09-16 —
  question round 3, item 3), verbatim: *"Crs.source gains the third value `format-rule` beside
  `file` and `caller_asserted`, with crs.provenance carrying the specific class
  (`crs:format-default`). Existing assertions re-aimed with the ruling named; the manifest carries
  the same value; recorded as a value-domain widening under the SKP 0.3 bump."*

  Why it is owed: an admission GeoParquet's absent-`crs`-key rule supplied recorded
  `crs_source = "file"`, which states that the file declared a CRS it does not declare — a false
  record, and one that reached published bundle manifests (`crs_source` /`crs_source_kind` in
  `kernel/src/bundle`). The P1 reviewer's Finding 1 named it; this closes it. The two facts now sit
  side by side and say different things: `crs.source` says *a rule supplied it*,
  `crs.provenance` says *which rule* (`crs:format-default`).

  **Recorded as a widening under a bump that is already happening, not as a licence to widen
  silently.** The entry-30 addendum above sets out when a value-domain widening may ride an
  unchanged version and when it may not; this one does not need that licence, because `skp/0.3` is
  being minted in the same commit and its field set is not yet closed. The manifest carries the
  identical value by construction — `kernel/src/publish` writes `crs.source().as_str()` — so the
  wire and the published artifact cannot disagree.
- **Both new refusal surfaces now carry their typed code into the string they cross as.** A
  data-plane terminal's `detail` is `"<code>: <display>"` (`kernel/src/skp.rs::terminal_detail_of`,
  applied at `kernel/src/lib.rs`'s `EngineSource::next_into`), and a publish refusal reaching the
  shell is `"<code>: <display>"` too (`PublishError::refusal_detail`, applied at **both** of
  `frontends/shell/src-tauri/src/publish.rs`'s preflight sites). **Scoped to `PublishError`**: the
  same seam also carries refusals that are not publish errors at all — a permission error, an IPC
  rejection, the unknown-attempt sentence — and those have no typed code and are not given one. The
  shell's own parser (`frontends/shell/src/publish/formatPublishRefusal.ts`) reads a `publish.*`
  prefix when there is one and labels the rest `publish-refused`.

  **Neither is a wire-format change**: both ride a `String` that already existed, and
  `protocol/data-plane/` still has an empty diff for this version. It is recorded here because a
  client now depends on the shape: the code is a **prefix**, and a client matches it as one.
- **`identity.uniqueness`'s documented value set was two and is three.** The third,
  `"by-construction-within-generation"`, comes from the **PROPOSED** ADR-016 Amendment 1, which
  binds nothing until the human accepts it; it is emitted because this cut implements the session
  tier, not because the accepted ADR lists it. The accepted ADR-016 §6 lists two, and nothing in
  this cut treats the amendment as settled.

### skp/0.4 — crs-unit-fact-and-bounds

**The version's FULL field set, as §8's own discipline requires — every field `skp/0.4` adds, in
one list.**

`describe` **response** gains one member:

- **`crs.unit: "degree" | "metre" | "other" | "unestablished"`** — the engine's recorded
  `AdmissionRecord::coordinate_unit` class (`engine/src/geoparquet.rs`), read through the kernel's
  private `crs_unit_of`. `"other"` means both axes named one unit that is neither degree nor
  metre; its name is not carried. The unit's *source* — which of `CoordinateUnitSource::Definition`
  or `::FormatRule` established it — is not carried either; this field states only the class.

**What `skp/0.4` deliberately does not add.** No unit *source* field. No `other` unit's name. No
new request member on `open_dataset`, `describe`, or any other command. No new refusal code.
`protocol/data-plane/` has an empty diff for this version.

Mechanics, the `skp/0.2`/`skp/0.3` precedent above followed exactly: one literal bumped
once, `"skp/0.3"` → `"skp/0.4"`; plain `==` comparison retained (`kernel/src/skp.rs`'s
`check_version`); `deny_unknown_fields` kept both directions; every fixture on both the Rust
(`protocol/skp/tests/data/*.json`, `protocol/skp/tests/fixtures.rs`) and TypeScript
(`frontends/shell/src/skp/__tests__/fixtures.test.ts`) sides of the wire updated in the same
commit as the literal bump.

**The literal follows merge order** (RULED 2026-09-24 (night) item (2),
`state/directives/2026-09-24-program-order-and-literals.md:5`): the watcher piece takes `skp/0.5`
and stacks its branch on this one, and B1 takes the literal after the watcher's. While this is
unmerged, further additions to it are appended addenda, the `skp/0.2`/`skp/0.3` precedent. Once
this piece merges to `main`, `skp/0.4`'s field set is closed and the next version bumps in the
stated order. **`skp/1` stays RESERVED** and must not be used for any interim version.

### Note to the `skp/0.3` entry: per-open references and generation values (2026-09-24)

**Appended on the human's ruling of 2026-09-24** (`DECISIONS-PENDING.md`, RULED 2026-09-24 —
question round 21, item 1, its rider (c)). The `skp/0.3` entry above is unchanged, and its rule
that no generation value crosses the wire (that entry's paragraph on what the version deliberately
does not add) stands as written; this note clarifies the rule in writing and does not reinterpret
it.

A per-open opaque reference is distinguished from a generation value only when every condition the
ruling states holds (paraphrased here; the ruling's words govern):

- it is opaque, minted per open and non-authorising, and it reveals no more than the
  `DatasetHandle` already on the wire;
- it never does a generation value's job: batch and ticket attribution stays with the ticket, and
  the reference is used only to route the ended-session event to its open (the ruling's
  rider (a));
- it is never persisted or published, and the recipe and bundle leakage tests that forbid a
  generation value are extended to name it too (the ruling's rider (b)).

The reference the ruling names is the session reference of
`docs/adr/ADR-035-dataset-session-ended-control-plane-event.md` Decision 4, which the watcher
piece introduces on `skp/0.5` (that ADR's Decision 6). A reference that fails any condition gets no
clarification from this note.

### skp/0.5 — the advisory source-change watcher (`engine/SOURCE-WATCHER-PREREGISTRATION.md`)

**The version's FULL field set, as §8's own discipline requires — every member `skp/0.5` adds, in
one list.**

`open_dataset` **response** gains one member:

- **`session: SessionRef`** (`"sr_" + 32 lowercase hex`, kernel-minted) — minted once per
  successful open, after admission. Authorizes nothing; no request type ever accepts it back.

`describe` **response** gains three top-level, always-present members, kept independent by
construction (addition 1 — none ever rewrites another):

- **`coverage: { state: "watching" | "checks-only", reason: string | null }`** — fixed at
  admission and never rewritten by a later loss (rule 3). `reason` is `Some` exactly for
  `checks-only`.
- **`checks: { state: "full" | "degraded", components: ("mtime" | "footer-hash")[] }`** —
  `engine::descriptor::SourceDescriptor::unestablished_components()`'s vocabulary, carried on the
  wire for the first time (ADR-016 A1 item 2's owed display). `components` is non-empty exactly
  for `degraded`.
- **`session_end: "observed-change" | "coverage-lost" | null`** — `Some` exactly once this
  dataset's generation has ended.

One new typed refusal:

- **`engine.source_coverage_lost`**, `fields.detail` — the session-ended family, not retryable, on
  `error_of`'s existing `EngineError` + variant-name rule. Never `engine.source_changed` for a
  coverage loss (block-on-sight 3).

One new control-plane event, the sole server-to-client push this spec defines (§4 item 7):

- **`skp://dataset_session_ended`**, payload `{ session: SessionRef, reason: "observed-change" |
  "coverage-lost" }`, `deny_unknown_fields`, exactly two members. Emitted at most once per ended
  dataset-session generation.

**What `skp/0.5` deliberately does not add.** No generation value anywhere on the wire (rider (a)).
No OS delivery deadline, event ordering against a data-plane frame, or latency claim (ADR-035
Consequences). No new command. `protocol/data-plane/` has an empty diff.

Mechanics, the `skp/0.2`–`skp/0.4` precedent followed exactly: one literal bumped once,
`"skp/0.4"` → `"skp/0.5"`; plain `==` comparison retained; `deny_unknown_fields` kept both
directions; every fixture on both the Rust (`protocol/skp/tests/data/*.json`,
`protocol/skp/tests/fixtures.rs`) and TypeScript (`frontends/shell/src/skp/__tests__/fixtures.test.ts`)
sides of the wire updated in the same commit as each addition. `skp/1` stays RESERVED.

### Second note to the `skp/0.3` entry: a session reference no client holds (2026-09-25)

**Appended on the human's ruling of 2026-09-25** (`DECISIONS-PENDING.md`, RULED 2026-09-25 — question round 23, item 2; a red line, answered in typed text). The `skp/0.3` entry and the note of 2026-09-24 above are unchanged; this note clarifies the rule in writing and does not reinterpret it. It is paraphrased here; the ruling's words govern.

`skp/0.5`'s kernel mints a `SessionRef` for every dataset-session generation, including one that `open_dataset` did not create (`docs/adr/ADR-035-dataset-session-ended-control-plane-event.md`, Note 2026-09-25). No response returns that reference, so no client holds it. It appears only on the `dataset_session_ended` event that ends its generation, which the shell drops as naming an unknown session.

- That reference does not engage the `skp/0.3` rule that no generation value crosses the wire, under round 21 item 1's riders: it carries no ticket attribution, and it is never persisted or published.
- It is containment for the close race, not a protocol feature. PLAN node `kernel-generation-close-races` makes the path that mints it unreachable and adds a test proving that.

A reference that fails any condition in this note or in the 2026-09-24 note gets no clarification from either.

### skp/0.6 — attribute projection on `viewport_query` (Brief B stage B1)

**The version's FULL field set, as §8's own discipline requires — every member `skp/0.6` adds, in
one list.**

`viewport_query` **request** gains one member:

- **`columns: Option<Vec<String>>`** — an ordered, caller-declared attribute projection. Follows the
  `bbox_crs`/`filter` discipline exactly (§7.2): no `#[serde(default)]`, no `skip_serializing_if`,
  `None` serializes to JSON `null`, always present, never omitted. `null` is unchanged from every
  version before this one — no attribute columns. `Some(&[])` is refused
  (`skp.projection_empty_list`) and is never read as `null` (entry 79 item (1)).

`describe` response's `schema` rows gain one member:

- **`projectable: bool`** — whether this column could be named in a `columns` projection today,
  live (`engine::attributes::admit_projection_column`). Never a claim about publishing: a
  projectable `Float32` or dictionary column is still refused at publish preflight by the
  bundle-format restriction (§9.5), which this fact does not consult.

Seven new typed refusals, six mapped 1:1 from `engine::attributes::ProjectionError`
(`kernel::skp::projection_error_of`) and one minted at the SKP boundary (§9.5's own table):

- `skp.projection_empty_list`, `skp.projection_too_many_columns`, `skp.projection_column_unknown`,
  `skp.projection_column_is_geometry`, `skp.projection_column_is_identity`,
  `skp.projection_column_duplicated`, `skp.projection_type_not_admitted`.

**What `skp/0.6` deliberately does not add.** No new command. No wire list-size ceiling beyond the
count check that already runs first. `protocol/data-plane/` has an empty diff — the widening lives
inside the Arrow IPC payload; `attribute_columns` rides the schema metadata, and no attribute value
crosses the control plane.

Mechanics: one literal bumped once, `"skp/0.5"` → `"skp/0.6"`, in `6cd1764`, which carries both
sides' fixtures for the literal (`protocol/skp/tests/data/*.json`, `protocol/skp/tests/fixtures.rs`
and `frontends/shell/src/skp/__tests__/fixtures.test.ts`); plain `==` comparison retained;
`deny_unknown_fields` kept both directions. The version's fixtures changed in `2963021`, `6cd1764`,
`9348a40` and `5358ff6` (§4 item 13 states which side each carried). `skp/1` stays RESERVED.

### skp/0.7 — column names that do not round-trip (§10 Amendment 12, wave-2 A2-1)

**The version's FULL field set, as §8's own discipline requires — the one member `skp/0.7` adds.**

One new typed refusal, mapped 1:1 from `engine::attributes::ProjectionError::ColumnNameNotAddressable`
(`kernel::skp::projection_error_of`), the eighth `skp.projection_*` code (§9.5's own table):

- **`skp.projection_column_name_not_addressable`**, fields `column` and `detail` — a column whose
  bound name does not round-trip through this engine's own admission (DuckDB's Arrow export
  truncated it at U+0000, or the name itself carries U+0000). Checked first among the per-column
  rules (§9.4's dated note), so it is never masked by a geometry, identity, duplicate or type
  refusal that could not be trusted to mean what it says about such a name.

`describe`'s `schema[].name` is now documented as the **bound** name, and a filter predicate naming
a not-addressable column is refused `skp.filter_column_not_filterable` (§7.3's dated note; no new
filter code).

**What `skp/0.7` deliberately does not add.** No new command, no new request or response member.
`protocol/data-plane/` has an empty diff.

Mechanics: one literal bumped once, `"skp/0.6"` → `"skp/0.7"`, in one commit, `19f37da`, which
carries both sides' fixtures for the literal
(`protocol/skp/tests/data/*.json`, `protocol/skp/tests/fixtures.rs` and
`frontends/shell/src/skp/__tests__/fixtures.test.ts`) and the new error fixture
(`v0-error-projection_column_name_not_addressable.json`) together; plain `==` comparison retained;
`deny_unknown_fields` kept both directions. `skp/1` stays RESERVED.

### skp/0.8 — bind admission's type rules (`engine/FILTER-BIND-COERCIONS-PREREGISTRATION.md`)

**The version's FULL field set, as §8's own discipline requires — no request or response member,
no command.** One new typed refusal, mapped 1:1 from `engine::predicate::FilterError::
TypeNotAdmitted` (`kernel::skp::filter_error_of`), the twelfth `skp.filter_*` code (§7.5's dated
note):

- **`skp.filter_type_not_admitted`**, fields `construct`, `operand_types` (entries joined with
  `"; "`) and `reason` (one of five fixed values). Refused synchronously, in stage 3, after the
  surrogate prepare and the BOOLEAN check (§7.6's dated note), before any lease or mint.

`protocol/data-plane/` has an empty diff.

Mechanics: one literal bumped once, `"skp/0.7"` → `"skp/0.8"`, in one commit, which carries both
sides' fixtures for the literal (`protocol/skp/tests/data/*.json`, `protocol/skp/tests/fixtures.rs`
and `frontends/shell/src/skp/__tests__/fixtures.test.ts`) and the new error fixture
(`v0-error-filter_type_not_admitted.json`) together; plain `==` comparison retained;
`deny_unknown_fields` kept both directions. `skp/1` stays RESERVED.

> **Dated note, no literal change (2026-10-02; PLAN node `skp-cancel-state-closed-set`, question
> round 38, item 1).** A sentence was added in place to §1's `cancel`, stating that `state` is a
> closed set and that no tolerant reader accepts a value outside it. The literal stays `skp/0.8`:
> no key, value, code or command is added or removed, and the kernel's serialized response for each
> outcome is unchanged: no new key and no value-domain widening, per the entry-30 addendum's
> versioning disposition (§8, entry 30). Two shared cancel-response fixtures
> (`v0-cancel-response-unknown.json`, `v0-cancel-response-already_terminal.json`) landed with both
> sides' tests in one commit. The conformance harness's one reported divergence (D1) is resolved.
> `protocol/data-plane/` has an empty diff.

> **Dated note, no literal change (2026-10-05; PLAN node `b1-engine-kernel-half-followups`).** The
> `skp/0.6` fixture-commit lists (§4 item 13; the mechanics under §8's `skp/0.6` entry; §9.1;
> `SKP_VERSION`'s doc) name that version's two-sided wire fixtures only:
> `protocol/skp/tests/data/*.json`, with `fixtures.rs` and `fixtures.test.ts`. The conformance
> suite's spec-derived fixtures under `protocol/skp/tests/conformance/` are outside those lists;
> they were updated for `skp/0.6` in `c9ec02e` (B1 §10, Amendment 9). No literal, key, value, code
> or command changes, and `protocol/data-plane/` has an empty diff.

### skp/0.9 — MultiPolygon admission (`engine/MULTIPOLYGON-MP1-PREREGISTRATION.md`, ADR-034)

**The version's FULL field set, as §8's own discipline requires — no command, no request member,
no error code.** Two changes to `describe`'s `geometry` member, both on `GeometryInfo`:

- **`geometry.encoding` gains a second value, `"geoarrow.multipolygon"`**, beside
  `"geoarrow.polygon"`. It is the engine's encoding for this open (ADR-034 Decision 2): fixed at
  open from the file's declared `geometry_types`, and the value every batch's envelope carries.
  It is the engine's fact, never the file's own type.
- **`geometry.declared_types`, a new member after `encoding`: `Option<Vec<String>>`.** The file's
  `geometry_types` as declared, in declared order and with its case as written (ADR-034
  Decision 3). `null` means the key is absent from the file's metadata; `[]` means the file
  declares an empty list; the two are different facts. The key is always present, never omitted
  (question round 59, item 4's ruling (b1) and (c1): a non-string member is refused at open and
  never reaches this field).

§1's `describe` block is updated in place to name both (the in-place update this entry records).
§5 is unchanged: `engine.geo_metadata` and `engine.wkb` keep their codes with no fields.
`protocol/data-plane/` has an empty diff.

Mechanics: one literal bumped once, `"skp/0.8"` → `"skp/0.9"`, in one commit, which carries both
sides' fixtures for the literal and the new member (`protocol/skp/tests/data/*.json`,
`protocol/skp/tests/conformance/fixtures/*.json`, `protocol/skp/tests/fixtures.rs` and
`frontends/shell/src/skp/__tests__/fixtures.test.ts`) together; the version-refusal conformance
fixture that named `skp/0.9` as an unsupported future version is renumbered to name `skp/0.10`
instead. Plain `==` comparison retained; `deny_unknown_fields` kept both directions. `skp/1`
stays RESERVED.

### skp/0.10 — Point admission (`engine/GEOMETRY-POINTS-PREREGISTRATION.md`, ADR-034)

**The version's FULL field set, as §8's own discipline requires — no command, no request member,
no response member, no error code.** One change to `describe`'s `geometry` member, on
`GeometryInfo`:

- **`geometry.encoding` gains a third value, `"geoarrow.point"`**, beside `"geoarrow.polygon"` and
  `"geoarrow.multipolygon"`. It is the engine's encoding for this open (ADR-034 Decision 2): fixed
  at open from the file's declared `geometry_types` (a declared set of exactly Point gives it) and
  the value every batch's envelope carries. It is the engine's fact, never the file's own type.
  `declared_types` is unchanged.

§1's `describe` block is updated in place to name all three values (the in-place update this entry
records). §5 is unchanged. `protocol/data-plane/` has an empty diff.

Mechanics: one literal bumped once, `"skp/0.9"` → `"skp/0.10"`, in one commit, which carries both
sides' fixtures for the literal (`protocol/skp/tests/data/*.json`,
`protocol/skp/tests/conformance/fixtures/*.json`, `protocol/skp/tests/fixtures.rs` and the shell's
TypeScript literal and its tests) together; the version-refusal conformance fixture that named
`skp/0.10` as an unsupported future version is renumbered to name `skp/0.11` instead. Plain `==`
comparison retained; `deny_unknown_fields` kept both directions. `skp/1` stays RESERVED.

> **Dated note, no literal change (2026-10-07; PLAN node `kernel-close-races-followups`).** (i) The
> `skp/0.3` entry's refusal-surfaces bullet names `EngineSource::next_into` as where a terminal's
> `detail` gets its `"<code>: <display>"` prefix. At commit 99f4c437e81ad3286a9f388ea466e3f76d322556
> (a commit on main), `terminal_detail_of` is called from three product functions in
> `kernel/src/lib.rs`: `EngineSource::next_into`, `EngineSourceFactory::create_from_raw_params` and
> `EngineSourceFactory::liveness_refusal`. The shape is the same at each, and the bullet is not
> edited. (ii) §1's `close_dataset` paragraph was corrected in place: its second sentence said each
> live stream's registry entry holds its own `Arc<Dataset>` clone, which the code does not do, and
> now states what `Catalog::remove`'s doc says of live streams and pool leases, and that
> `TicketState`'s variants in `kernel/src/skp.rs` carry the dataset by name in their `dataset` field. (iii) No literal, key, value, code or command
> changes, and `protocol/data-plane/` has an empty diff.

### skp/0.11 — LineString and MultiLineString admission (`engine/GEOMETRY-LINES-PREREGISTRATION.md`, ADR-034)

**The version's FULL field set, as §8's own discipline requires — no command, no request member,
no response member, no error code.** One change to `describe`'s `geometry` member, on
`GeometryInfo`:

- **`geometry.encoding` gains a fourth and a fifth value, `"geoarrow.linestring"` and
  `"geoarrow.multilinestring"`**, beside `"geoarrow.polygon"`, `"geoarrow.multipolygon"` and
  `"geoarrow.point"`. Each is the engine's encoding for this open (ADR-034 Decision 2): fixed at
  open from the file's declared `geometry_types` (a declared set of exactly LineString gives the
  fourth; a set of LineString and MultiLineString members that includes MultiLineString gives the
  fifth) and the value every batch's envelope carries. It is the engine's fact, never the file's own
  type. `declared_types` is unchanged.

§1's `describe` block is updated in place to name all five values (the in-place update this entry
records). §5 is unchanged. `protocol/data-plane/` has an empty diff.

Mechanics: one literal bumped once, `"skp/0.10"` → `"skp/0.11"`, in one commit, which carries both
sides' fixtures for the literal (`protocol/skp/tests/data/*.json`,
`protocol/skp/tests/conformance/fixtures/*.json`, `protocol/skp/tests/fixtures.rs` and the shell's
TypeScript literal and its tests) together; the version-refusal conformance fixture that named
`skp/0.11` as an unsupported future version is renumbered to name `skp/0.12` instead. Plain `==`
comparison retained; `deny_unknown_fields` kept both directions. `skp/1` stays RESERVED.

### Note: a covering that names a column the file lacks (2026-10-09; no literal change)

**`skp/0.11` stands; no literal is bumped and no fixture changes** (`engine/COVERING-NAMES-MISSING-COLUMN-PREREGISTRATION.md` §2d, Branch A as ruled by its Amendment 2). The basis is the entry-30 addendum's disposition above: no key is added, no code is added, and no value domain widens.

- `describe.covering_bbox` is `true` only for a covering this engine can address and whose path the file's schema resolves. For a file whose declared covering names a column the schema does not contain, it reads `false`, as it already does for a covering carrying U+0000.
- A `viewport_query` with a bbox on such a dataset refuses `engine.no_covering_bbox` synchronously, before the mint, with the existing `detail` field naming the missing path. A `viewport_query` without a bbox is unchanged.
- `open_dataset` for such a file succeeds, as before.
- `protocol/data-plane/` has an empty diff.

### Note: the live sections brought current (2026-10-11; no literal change)

**`skp/0.11` stands; no literal is bumped and no fixture changes.** PLAN node `skp-v0-live-sections-current-area-c`, base 1457fbd0a09464c03082a2aea3df65dd1171bc95 on main. This note is the only §8 change.

- **In place, by section.** §1: `open_dataset`'s response gains `session`; the path sentence states what the host and engine do with the path; the `describe` lead's currency sentence is replaced by one that points to this note, and its accessor sentence reads accessors where one exists and names `extent` (no accessor, §2 C1), `coverage` and `session_end` (host state) as the ones that do not; the `describe` block gains `coverage`, `checks`, `session_end` and `schema[].projectable`, in the shapes the `skp/0.5` and `skp/0.6` entries give; the `cancel` paragraph states how the host reads the handle and the `unknown` answer; the lead names the literal by pointing to §4 item 3. §3: the lead changes from refusal to rejected, and the `HexF64` bullet states where a malformed value is rejected. §4: item 1's publish parenthetical states ADR-017's exposure-review completion of 2026-08-17 as that ADR records it, and item 3 states the current literal. §5: the `skp.` example list, one reserved line, and, outside §5, a section cite corrected from §6 to §5 in §4 item 8 and §7.5. §7.1 and §9.1 each gain a dated note. §9.5's heading names eight codes.
- **Three codes never produced.** `skp.unknown_handle`, `skp.malformed_hex_f64` and `skp.bbox_not_finite` were never produced by the host. They are struck from §5's examples by the human's ruling (`state/directives/2026-10-10-docs-lane-slot-2-order-reaim-answers-strike-crs-wording.md`, item 4) and listed in §5 as reserved.
- **Fixtures and the conformance record.** The conformance fixtures' `expected_refusal_code` values for the nine `HexF64` fixtures that carry one still name two of those codes, unchanged under the ruling; nothing reads that field. AMBIGUITIES A3 and A8 stay as recorded.
- **The reading this piece applies.** §§1–7 and §9 are the live current-shape description. §8's preamble names §§1–7. §9 is laid out as §7 and updated in place by its own dated notes. §7's lead of 2026-08-13 describes §§1–6 as they stood then.
- **No wire change.** No key, value or command is added or removed; no code the host produces is added or removed; the kernel's serialized responses are unchanged; `protocol/data-plane/` has an empty diff.

### skp/0.12 — `record_step` (B2 piece 1b, `kernel/B2-1B-RECORDING-PREREGISTRATION.md`, ADR-036 §12)

**The version's FULL field set, as §8's own discipline requires:** one command and its two types, five codes, and no change to the other five commands.

- **A sixth command, `record_step`:** request `{skp, dataset, intent}`, response `{}`; `intent` is §10.2's closed `{action, params}`. No `actor`, `at`, id or effect crosses the wire, and no id is returned (ADR-004 Amendment 4).
- **Five new `skp.*` codes:** `skp.session_history_unwritable` (`detail`), `skp.session_history_full` (`limit`), `skp.session_history_stopped`, `skp.step_line_over_ceiling` (`saw`, `limit`) and `skp.style_value_not_admitted` (`property`, `detail`). §10.4 lists the codes it reuses.

§1 and §4 are updated in place to count six commands; §5 is unchanged; `protocol/data-plane/` has an empty diff. Mechanics: the literal `"skp/0.11"` → `"skp/0.12"` is bumped in one commit with its fixtures (`protocol/skp/tests/data/*.json`, the conformance fixtures, `protocol/skp/tests/fixtures.rs`) and the shell's TypeScript literal and the two shell tests that carry it, together with `record_step`'s types and wire fixtures. The version-refusal fixture that named `skp/0.12` as an unsupported future version is renumbered to name `skp/0.13`. Plain `==` retained; `deny_unknown_fields` kept both directions; `skp/1` stays RESERVED. The kernel's `StepRecorder` hosts the command, so `SkpHost::new` is unchanged.

### skp/0.13 — `save_project`, and a categorical match on `record_step`'s `fillColor` (B2 piece 1c, step 1, `kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md`, ADR-036)

**The version's FULL field set, as §8's own discipline requires:** one command and its types, five codes, and one widened value; no change to the other five commands.

- **A seventh command, `save_project`:** request `{skp, dataset, folder, workspace}`, response `{project, history_mark, project_relative}`; §11.2 gives both. `folder` is `string | null`, always present. `workspace` has four members, `filter`, `clauses`, `style` and `view`, each a closed shape, and `view` is `{centre, zoom}` with `HexF64` numbers (§3).
- **Five new `skp.*` codes:** `skp.project_folder_not_given`, `skp.project_folder_holds_project` (`folder`), `skp.project_file_unwritable` (`detail`), `skp.project_file_refused` (`path`, `rule`) and `skp.project_lineage_not_kept_by_this_version`. §11.4 lists them.
- **`record_step`'s `style.set` for `fillColor`** takes `"#rrggbb"` or a categorical match, `{match: {column, cases: [{when, then}, …], on_null, on_unmatched}}`, a closed shape with every member required (§10.2). The other three properties are unchanged, and `actions` stays 2. §10.3's check (6) and §10.4's `skp.style_value_not_admitted` row gain the match's cases.

§1 and §4 are updated in place to count seven commands; §5 is unchanged; `protocol/data-plane/` has an empty diff. Mechanics: the literal `"skp/0.12"` → `"skp/0.13"` is bumped in one commit with its fixtures (`protocol/skp/tests/data/*.json`, the conformance fixtures, `protocol/skp/tests/fixtures.rs`), the shell's TypeScript literal and the two shell tests that carry it, and the types above; `project_relative` joined the response in a second commit on the branch, under the same literal, before the version reached main (the piece's form, `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md`, Amendment 20). The version-refusal fixture that named `skp/0.13` as an unsupported future version is renumbered to name `skp/0.14`. Plain `==` retained; `deny_unknown_fields` kept both directions; `skp/1` stays RESERVED.

### Note: open_dataset refuses a name closed during its admission (2026-10-26; no literal change)

**skp/0.12 stands; no literal is bumped and no fixture changes.** §1's open_dataset section gains one paragraph in place: open_dataset may refuse as skp.unknown_dataset, the existing code, with its existing message and handle field. No key, value or command is added or removed; protocol/data-plane/ has an empty diff.

### Note: each open of one file keeps its own session record (2026-11-14; no literal change)

**`skp/0.13` stands; no literal is bumped and no fixture changes.** §11's `save_project` reply now follows the record of the open saved, and no key, value or command is added or removed.

- **The change.** Each open of a dataset has a session record of its own, from its first recorded step, until a save binds it to a project; before, opens of one path admitted under the same claims shared one record. So, in one run, when a file is opened, a step is recorded and the open is saved, and the same file is opened again under the same claims and the second open is saved to another folder: every save of the second open replied `history_mark: "withheld"` before, because the first project held the shared record, and now replies `"written"` when the second open's recorded steps reach the saved workspace, as for any save, and `"withheld"` while the second open has no recorded step. Where the first open was not saved, the second open's save moved and could mark the shared record before; it now binds and marks only the second open's own record.
- **What did not change.** The values `written` and `withheld` and the reply shape are as before. `protocol/data-plane/` has an empty diff.
- **Where the sentences are.** §11.2's `history_mark` paragraph and §11.3's "Every save" bullet are brought current in place.

### skp/0.14 — `open_project` (B2 piece 1c, step 2, `kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md`, Amendment 43)

**The version's FULL field set, as §8's own discipline requires:** one command and its types, nine codes, two changed messages and one changed code. The other seven commands keep their requests and replies; of these codes and messages, `save_project` can return `skp.project_file_names_another_project`, the changed code and `skp.project_file_refused`'s new message, and `open_dataset` can return `skp.cancel_key_in_use`'s.

- **An eighth command, `open_project`:** request `{skp, folder, cancel_key, answer, relink}`, reply one of `{opened}`, `{question}` and `{not_found}`; §12.2 gives every member. `answer` and `relink` are always present, `null` for none.
- **Nine new `skp.*` codes:** `skp.project_file_unreadable` (`detail`), `skp.project_machine_record_refused` (`file`, `rule`), `skp.project_known_folders_full` (`project`, `count`), `skp.project_open_elsewhere` (`project`), `skp.project_machine_store_failed` (`detail`), `skp.project_target_unresolvable`, `skp.project_target_through_link` (`locator`, `segment`), `skp.project_target_wrong_kind` (`locator`, `segment`, `expected`) and `skp.project_file_names_another_project` (`project`, `found`). §12.4 and §11.4 list them.
- **Two messages change, with no field:** `skp.project_file_refused` and `skp.cancel_key_in_use`, which now names both calls that can hold a key.
- **One code changes:** a machine store file's refusal at `save_project` is `skp.project_machine_record_refused`, where it was `skp.project_file_refused`.

§1 and §4 are updated in place to count eight commands; §5 is unchanged; `protocol/data-plane/` has an empty diff. Mechanics: the literal `"skp/0.13"` → `"skp/0.14"` is bumped with its fixtures (`protocol/skp/tests/data/*.json`, the conformance fixtures, `protocol/skp/tests/fixtures.rs`), the shell's TypeScript literal and the three shell tests that carry it, and the types above. The version-refusal fixture that named `skp/0.14` as an unsupported future version is renumbered to name `skp/0.15`. Plain `==` retained; `deny_unknown_fields` kept both directions; `skp/1` stays RESERVED.

### Note: a `relink` after a refused locator (2026-11-23; no literal change)

**`skp/0.14` stands; no literal is bumped and no fixture changes.**

- **The change.** §12.3's `relink` bullet names a second case in which a client sends one, after `skp.project_target_unresolvable` with a `locator`. The kernel already used a `relink` before any locator at `skp/0.14`, so its answers do not change.
- **The machine.** §12.3 gains the bullet that says what "the machine" and "this machine" mean wherever §12 says them.
- **What did not change.** No key, value, code, message or command is added or removed, and `protocol/data-plane/` has an empty diff.

### skp/0.15 — the session tier's candidate list on `describe.identity` (identity-declaration-route-for-session-tier, ADR-016 Amendment 2 and the Note 2026-11-26)

**The version's FULL field set, as §8's own discipline requires:** one member on one reply, and nothing else. No command, request member, code or message is added, removed or changed; the other reply members are as at `skp/0.14`; the partitioned refusal's fixture message is brought to the engine's Display; the engine message itself is unchanged.

- **`describe`'s `identity` gains `candidate_columns: Option<[String]>`.** It is `Some` exactly when `class` is `"session-ordinal"`, and the list may be empty. It is `null` on a native or a mapped identity, and the key is always present (`deny_unknown_fields` stays on in both directions). The list is the engine's, from the same function and in the same order as the refusal's `candidate_columns` field; the kernel carries it as the engine gives it.
- **`candidate_columns`, on `engine.identity_unusable` and on `describe.identity`, widens in this version** (ADR-016, Note 2026-11-26). It names every column whose type `open_dataset` admits as an identity column — `Int8`, `Int16`, `Int32`, `Int64`, `UInt8`, `UInt16`, `UInt32` or `UInt64` — in schema order across all widths, unranked and unpreselected. Two kinds of column stay out of it, as before: a name that holds a comma (the `skp/0.2` P3c addendum) and a name nothing can address. The `skp/0.2` entry's "`Int64` and `UInt64` only" records that version and is not edited. No fixture changes for this: each fixture's list holds names only.

§1's `describe` block is brought current in place. `protocol/data-plane/` has an empty diff. Mechanics: the literal `"skp/0.14"` → `"skp/0.15"` is bumped with its fixtures (`protocol/skp/tests/data/*.json`, the conformance fixtures, `protocol/skp/tests/fixtures.rs`), the shell's TypeScript literal and the shell tests that carry it, and the three `describe` fixtures gain the member. The version-refusal fixture that named `skp/0.15` as an unsupported future version is renumbered to name `skp/0.16`.

### skp/0.16 — a file whose own `id` column cannot serve, opened by the user's choice (text-id-opens-for-the-session-by-row-position, ADR-016 Amendment 3)

**The version's FULL field set, as §8's own discipline requires:** two request members, one reply member and one code. No command is added or removed; the other members are as at `skp/0.15`.

- **`open_dataset` gains `set_aside_file_id: bool`, and `open_project` gains the same member.** It is always present, `false` for no choice, and has no default, so a request that omits it is refused at deserialize. It is a member of its own and never travels inside `identity`, which is also what a project records. §1 gives its contract; §12.3 gives `open_project`'s.
- **`describe`'s `identity` gains `set_aside_column: Option<String>`.** `"id"` exactly on an open made by that choice and `null` on every other, and the key is always present. On such an open `candidate_columns` leaves out the file's own `id` column (§1).
- **One code, `engine.identity_set_aside_refused`, with the field `detail`.** It is `EngineError::IdentitySetAsideRefused`, mapped as every `engine.*` code is (§5). Its message is the engine's own, and states one of three facts: the file's own `id` column serves as its identity, so it cannot be set aside; setting aside the file's `id` column cannot be combined with a declared identity column; or the file has no column named `id` to set aside.

| Code | Fields |
|---|---|
| `engine.identity_set_aside_refused` | `detail` |

- **Two messages change, with no field.** `engine.identity_unusable`'s message ends after its detail, where it carried a last sentence on synthesizing a row ordinal; and the detail of its type refusal ends "is not a mapping: it gives no stable identity". `skp.filter_identity_alias_ambiguous` has a second message, for a session-tier open made by the choice (§7.5).

§1's `open_dataset` and `describe` blocks, §12.2 and §12.3 are brought current in place. `protocol/data-plane/` has an empty diff. Mechanics: the literal `"skp/0.15"` → `"skp/0.16"` is bumped with its fixtures (`protocol/skp/tests/data/*.json`, the conformance fixtures, `protocol/skp/tests/fixtures.rs`), the shell's TypeScript literal and the shell tests that carry it; the request fixtures, the three `describe` fixtures and the conformance documents of the two commands gain the member; two fixtures are new (`v0-open_dataset-request-set-aside.json`, `v0-describe-response-session-ordinal-set-aside.json`); and the version-refusal fixture that named `skp/0.16` as an unsupported future version is renumbered to name `skp/0.17`.

### skp/0.17 — the source the engine checked, on `engine.identity_unusable` (text-id-reopen-with-a-recorded-declaration, ADR-016 Amendment 3, Decision 1)

**The version's FULL field set, as §8's own discipline requires:** one field on one code, and nothing else. No command, request member, reply member, code or message is added, removed or changed; every other member and field is as at `skp/0.16`.

- **`engine.identity_unusable` gains the field `identity_source`.** It is the source the engine checked when it refused: `file:id` when it checked the file's own `id` column with no declaration, and `mapped:<column>` when it checked the column a declaration named. These are the values of `describe.identity.source` (§1). The engine builds the value at the site that refuses (`IdSource::as_envelope_value`), the kernel passes it through as it passes `column`, and it composes, renames and derives nothing. The message is the engine's own and does not change: the field rides only in `fields`, as `candidate_columns` does.
- **At a reopen** (`open_project`, §12.3) the only declaration the engine can have been sent is the one the project file records, so `mapped:id` there means the project file's recorded declaration of `id` was refused. A client that offers the choice to open by row position (`set_aside_file_id`, §1) offers it only beside a refusal whose `identity_source` is `file:id`: a refusal with another value, or with no such field, is not offered it.

| Code | Fields |
|---|---|
| `engine.identity_unusable` | `column`, `detail`, `candidate_columns`, `identity_source` |

`protocol/data-plane/` has an empty diff. Mechanics: the literal `"skp/0.16"` → `"skp/0.17"` is bumped with its fixtures (`protocol/skp/tests/data/*.json`, the conformance fixtures, `protocol/skp/tests/fixtures.rs`), the shell's TypeScript literal and the shell tests that carry it; `v0-error-identity_unusable-with-candidates.json` gains the field (`file:id`); one fixture is new (`v0-error-identity_unusable-declared.json`, `mapped:id`); and the version-refusal fixture that named `skp/0.17` as an unsupported future version is renumbered to name `skp/0.18`.

### skp/0.18 — the recovery offer: `list_recoverable`, `recover_session` and `discard_recoverable` (B2 piece 1c, step 3, `kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`, ADR-036 §9 and §12)

**The version's FULL field set, as §8's own discipline requires:** three commands and their types, and four codes. The other eight commands keep their requests and replies; no message and no other code changes.

- **A ninth, a tenth and an eleventh command.** `list_recoverable`: request `{skp, dataset}`, reply `{records, more}`; `recover_session`: request `{skp, record, cancel_key, dataset}`, reply `{dataset, opened, steps}`; `discard_recoverable`: request `{skp, record}`, reply `{}`. §13.2, §14.2 and §15.2 give every member. `dataset` is always present on the first two, `null` for none, and `opened` is always present on the reply of the second, `null` when the kernel did not open the data. `data` is `{state: "found"}`, `{state: "not-found"}` or `{state: "cannot-be-offered", reason}`, with `reason` one of `no-step`, `later-version` and `locations-refused`.
- **Four new `skp.*` codes:** `skp.recoverable_record_locked` (`record`), `skp.recoverable_record_unknown` (`record`), `skp.recoverable_record_refused` (`record`, `file`, `rule`) and `skp.recoverable_record_not_for_this_open` (`record`). §14.4 lists them.
- **One code is reached by new paths.** `skp.session_history_unwritable` is `recover_session`'s refusal when the history could not be cut to its kept steps, its `detail` naming `set_len`, `seek` or `sync_all`; `list_recoverable`'s at a start when the session store's folder is there and cannot be read, its `detail` `read_dir: ` and the error's text (§13.3); and the refusal of each of the three commands when no per-user data directory resolves. Its code and field are §10.4's.
- **A clause of §10.3 changes** (`record_step`'s "Record only" bullet): outside §14, nothing in SKP restores a step.

§1 and §4 are updated in place to count eleven commands; §5 is unchanged; `protocol/data-plane/` has an empty diff. Mechanics: the literal `"skp/0.17"` → `"skp/0.18"` is bumped with its fixtures (`protocol/skp/tests/data/*.json`, the conformance fixtures, `protocol/skp/tests/fixtures.rs`), the shell's TypeScript literal and the shell tests that carry it, and the types above. The version-refusal fixture that named `skp/0.18` as an unsupported future version is renumbered to name `skp/0.19`. Plain `==` retained; `deny_unknown_fields` kept both directions; `skp/1` stays RESERVED.

### skp/0.19 — a file's own `file_row_number` column (ADR-016, its note on such a file)

**The version's full field set: one new value and three message changes. No command, no request member, no reply member, no error code and no field.**

- **`engine.identity_unusable`'s field `identity_source` gains a third value, `session-ordinal:file_row_number`,** beside `file:id` and `mapped:<column>`. The engine had no identity from the file's own `id` and no declaration, so it would have used the row position, and it refused because the file has a column of its own named `file_row_number`, in any letter case (A to Z). `column` gives that column's name as the file spells it. On an open with `set_aside_file_id`, `candidate_columns` leaves out `id`. The value is one `describe.identity.source` already has (§1).
- **With that value the message is `refused: ` and the detail,** without the words on stable feature identity that the other causes have. With either other value the form is unchanged.
- **A declared name that the file holds, and that no column is read under,** is refused with the name its column is read under, where the message said the file has no such column.
- **`engine.identity_set_aside_refused` can state a fourth fact:** the file holds `id`, but that column is read under another name.
- **For a client.** As before, the row-position choice is offered beside `file:id` only, so it is not offered beside the new value.

§1's `open_dataset` block is brought current in place.

`protocol/data-plane/` has an empty diff.

### skp/0.20 — a column's own name in the file (`name_in_file`)

**The version's full field set: one new member on one reply. No command, no request member, no error code and no message.**

- **`describe`'s `schema` rows gain `name_in_file: Option<String>`,** on every row, always present: `null` where the file's own name for the column equals `name` byte for byte, the file's own name where it does not, and an empty text for a column whose name in the file is empty. The engine pairs the file's footer with the resident schema by position at the open and never by name, so a shown name that the file holds for another column still says its own. Top-level columns only.
- **`name` is unchanged.** It stays the bound name (§1's dated note of `skp/0.7`) and the only name a request takes: a projection, a filter and an identity declaration go by `name`.
- **Mechanics.** The literal moves from `skp/0.19` to `skp/0.20` with its fixtures in one commit: the three conformance files and their README, the twelve request fixtures, `protocol/skp/tests/fixtures.rs`, the shell's TypeScript literal and four shell tests. The four `describe` reply fixtures gain the key on their rows; `v0-describe-response-renamed-columns.json` is new, and its `schema` is what the host answers for a file with renamed columns; its other blocks are copied from `v0-describe-response.json`. The version-refusal fixture that named `skp/0.20` as an unsupported future version is renumbered to name `skp/0.21`. Plain `==` retained; `deny_unknown_fields` kept both directions; `skp/1` stays RESERVED. An old reader is refused as `skp.version_unsupported`, as at every literal.

`protocol/data-plane/` has an empty diff.

### skp/0.21 — the other `geo` keys of a file (`source.other_geo_keys`), 2026-12-24

**The version's full field set: one new member on one reply. No command, no request member, no error code and no message.**

- **`describe`'s `source` gains `other_geo_keys`,** always present: `null` where there is nothing to tell, otherwise `{ keys, differs_in, some_unusable }` as the block in §1 gives it. The engine reads the first `geo` key in the file's order and compares each later one with it, member by member, after parsing it once where its bytes differ; a difference in `version`, `primary_column`, `encoding`, `geometry_types`, `crs` (its key state and its definition's text together), `covering` or `bbox` is named, and a key that is no UTF-8, no JSON or no sound `geo` value sets `some_unusable`. A difference in a member the engine does not read is not recorded.
- **Nothing else changes.** Which key is read does not change, no open is refused or admitted that was not, and nothing of the other key crosses the wire.
- **Mechanics.** The literal moves from `skp/0.20` to `skp/0.21` with its fixtures in one commit: the three conformance files and their README, the twelve request fixtures, `protocol/skp/tests/fixtures.rs`, the shell's TypeScript literal and four shell tests. The five `describe` reply fixtures gain the key as `null`; `v0-describe-response-geo-keys-differ.json` is new and holds the member a file whose second key differs in all seven facts is answered with. The version-refusal fixture that named `skp/0.21` as an unsupported future version is renumbered to name `skp/0.22`. Plain `==` retained; `deny_unknown_fields` kept both directions; `skp/1` stays RESERVED. An old reader is refused as `skp.version_unsupported`, as at every literal.

`protocol/data-plane/` has an empty diff.

### skp/0.22 — a date column is shown, 2026-12-25

**The version's full field set: no new member, no command, no request member and no error code. What changes is which columns a projection admits, one value in `describe`, and the text of one refusal.**

- **`describe`'s `projectable` is `true` for a column of Arrow type `Date32`** (`kernel/src/skp.rs`'s `describe_dataset`, from the engine's one admission function); a dictionary over dates stays `false`.
- **`viewport_query` with `columns` naming a date column is admitted,** and the batch carries the column as `Date32` (§9.3's dated note). The batch layout and `protocol/data-plane/` are unchanged.
- **The `message` of `skp.projection_type_not_admitted` ends with `, a dictionary over one of those types, or dates.`** and its `detail` list ends `or date32)` (§9.5's dated note).
- **Unchanged in outcome:** a filter naming a date column, unless it is refused first for another reason, is refused `skp.filter_column_not_filterable` with the reason it always had (§7.3's dated note), and a publish that names one is refused `publish.engine` (§9.5's dated note).
- **Mechanics.** The literal moves from `skp/0.21` to `skp/0.22` with its fixtures in one commit: the three conformance files and their README, the twelve request fixtures, `protocol/skp/tests/fixtures.rs`, the shell's TypeScript literal and four shell tests. `v0-error-projection_type_not_admitted.json` carries the new message. The version-refusal fixture that named `skp/0.22` as an unsupported future version is renumbered to name `skp/0.23`. Plain `==` retained; `deny_unknown_fields` kept both directions; `skp/1` stays RESERVED.

`protocol/data-plane/` has an empty diff.

### Note: a filter may name a date column and a written date (2026-12-26; no literal change)

The texts that a filter admits widen by `Date32` columns (§7.3) and by one form of cast (§7.4). No key, command, code or `reason` value is added, and no fixture changes. A client of this literal sends the text as before and reads either answer in shapes that it has. The dialect stays `duckdb-expr/0`.

### skp/0.23 — the unplaced rows (ADR-038)

**The version's full field set: one request member and one protocol-level code. No command, no reply member.**

- **`viewport_query`'s request gains `unplaced_rows: bool`, always present.** No serde default: a request without it is refused at deserialization naming the member, and a request that carries it reaches an older host as an unknown member, refused there. `false` is every request as it was.
- **A new protocol-level code, `skp.unplaced_rows_with_bbox`, with no fields,** for `unplaced_rows: true` beside a `bbox` that is not `null`. The check stands after the check that the dataset is open and before `columns`, `filter`, a lease of either class and the ticket, so a request that asks both this and something else wrong is answered with this refusal. Its message is a string the human has not yet seen, behind the placeholder mark.
- **The data plane does change.** A stream opened with `unplaced_rows: true` ends clean with terminal code 6 and never with code 0, also when both its facts are zero: the payload is 10 bytes, the code, the count of unread rows as a big-endian u64 and one byte, 0 or 1, for whether a row limit stopped the read. Code 5 stays reserved and is never sent. A code-6 end with no count is not sent: the stream ends with a failure whose code is `engine.internal_inconsistency`. `SUBPROTOCOL` stays `spatial-dp.v0`. An old reader meets code 6 as an unknown terminal code and takes it as a decode failure, never as complete; it cannot arise in the shipped app, where both sides ship together.
- **For a client.** The shell sends `true` in a request of its own, after a plan's tiles, and `false` in every other request.

§1's `viewport_query` block is brought current in place.

### Note: a reopened project's steps start from the filter its file held (2026-12-31; no literal change)

`skp/0.23` stands; no literal is bumped, no shape and no fixture changes. A save of a reopened project whose filter is the one its file held at the open, with no recorded step that applied or cleared a filter, now replies `written` where it replied `withheld` for that filter alone: at least one step is recorded, the style values the steps set are the saved ones, and the history takes the line. A save of a reopened project whose file held a filter at the open and that now has none, with no recorded step that cleared it, now replies `withheld` where it could reply `written`. No key, value or command is added or removed, and `protocol/data-plane/` has an empty diff. §11.2 and §11.3 are brought current in place.

### Note: what the kernel holds in memory of the steps (2027-01-01; no literal change)

`skp/0.23` stands; no literal is bumped and no fixture changes. §10.3's "Record only" bullet said that the kernel holds no workspace state. That was true at `skp/0.12`; since `skp/0.13` the kernel holds in memory what the steps last set, and since the change of 2026-12-31 also a reopen's saved filter, and `save_project` compares both with the saved workspace (§11.2). The sentence is brought current in place; no request, reply or refusal changes.

### Note: a save after an open over a changed file leaves out the time stamp (2027-01-01; no literal change)

`skp/0.23` stands; no literal is bumped and no fixture changes. After an `open_project` whose `check` named a difference in `observed`, the recorded time stamp is the state `not-reported` if the saved workspace holds a filter and no `filter.apply` step has been recorded since that open, or holds a `fillColor` match and no `style.set` step on `fillColor` has been recorded since that open (ADR-036 §5 and its amendment on the time stamp). No key, value or command is added or removed, and no request, reply or refusal changes. §11.3 is brought current in place.

### Note: the app's session log may hold two kinds of handles (2027-01-02; no literal change)

`skp/0.23` stands; no literal is bumped and no fixture changes. §3 said without exception that no handle may be written to disk or logged, while lines of the app's session log hold the handles of streams and datasets. §3 gains one exception, for that log and for those two kinds alone (docs/09, "The session log"). It does not cover one line on standard error that holds a dataset's handle, nor the page's own console, which gets both kinds: there §3 is not kept on the day of this note. The rest of the rule stays, and no request, reply or refusal changes. §3 is brought current in place.

## 9. Attribute projection on `viewport_query`

**Brief B stage B1** (`engine/B1-PROJECTION-PREREGISTRATION.md`), following ADR-023 Decision §§1–5
and §§8–11 as amended, and ADR-021's Note 2026-09-24. This section is laid out as §7 is: version,
wire shape, contract, refusal table, pre-lease admission, data plane.

### 9.1 Version

`skp` is now compared against `"skp/0.6"`, still `==` (§4 item 3). `deny_unknown_fields` stays on
every derived struct in both directions. The literal bump and both sides' fixtures for it landed
together in `6cd1764`; the version's fixtures also changed in `2963021`, `9348a40` and `5358ff6`
(§4 item 13; the mechanics under §8's `skp/0.6` entry).

> **Dated note, `skp/0.7` (2026-09-29; §10 Amendment 12, wave-2 A2-1).** `skp` is now compared
> against `"skp/0.7"`, still `==`. `deny_unknown_fields` is unchanged; both sides' fixtures and the
> new error fixture landed with the literal bump, in the same commit (§8's `skp/0.7` entry).

> **Dated note (2026-10-11; no literal change).** The literal has been bumped since; §4 item 3
> states the current one.

### 9.2 The wire shape

```
{ skp, dataset, bbox, bbox_crs, limit, filter, columns: Option<Vec<String>> }
  →  { stream: StreamHandle, expires_in_ms: u32 }
```

`columns` is the only change to `viewport_query`'s request; the response is untouched. `describe`
gains `projectable: bool` on every `schema` row (§8's `skp/0.6` entry).

### 9.3 The contract

`columns` is an ordered, caller-supplied list of attribute column names. Admitted, the projection
widens the batch schema to `[id, geometry, ...columns]`, in declared order — `id` at column 0
(non-null), geometry at column 1, unchanged. Every projected column is nullable, whatever the
source's own nullability, on `admit_attribute_type`'s existing discipline (`engine/src/attributes.rs`).
`Float32` is admitted and emitted as `Float32`, never widened. A dictionary-encoded column is
admitted exactly when its value type is, and is emitted as the value type — never as the dictionary
index.

> **Dated note, `skp/0.22` (2026-12-25; ADR-023's Note 2026-12-25).** A column of Arrow type
> `Date32` is admitted and emitted as `Date32`, never converted: the stored day travels unchanged.
> A dictionary over dates is **an exception to the rule above** that a dictionary-encoded column is
> admitted exactly when its value type is: it is refused as `skp.projection_type_not_admitted`,
> because `is_admitted_scalar` leaves `Date32` out on purpose.

`columns: null` is unchanged from every version before this one: no `attribute_columns`, the frame
tag, `crs`, `crs_source`, `axis_order`, `axis_normalization` and identity metadata all byte-identical
to before this cut.

### 9.4 Projection admission order, pre-lease and pre-mint

Runs inside `kernel::skp::build_viewport_query`, before filter admission (O3 — it is pure and takes
no admission-class lease) and before `open_engine_stream` leases a connection or `tickets.mint` ever
runs (ADR-023 §3; ADR-019):

1. `Some([])` refuses `skp.projection_empty_list`, minted at the SKP boundary and never read as
   `null` (F4; entry 79 item (1)).
2. The count ceiling (`MAX_PROJECTED_ATTRIBUTES = 32`) is checked before any name is resolved.
3. Names are resolved in declared order. The reserved wire identity name `id` is recognised before
   the unknown-column check (O8) — a mapped identity's file, carrying no column literally named
   `id`, still refuses a request for `id` as an identity collision rather than as unknown.
4. Per-column rules run in declared order: geometry, identity (the mapped identity's own source
   column), duplicate, type. Every declared name is resolved (step 3) before any per-column rule
   runs, so a later name's resolution failure is reported ahead of an earlier name's per-column
   failure.
5. The first failure is reported.

> **Dated note, `skp/0.7` (2026-09-29; §10 Amendment 12, wave-2 A2-1).** Step 4's per-column order
> is now **name, geometry, identity, duplicate, type**: whether the resolved column's own bound name
> round-trips through this engine's admission is checked first, ahead of every other per-column
> rule — a name nothing can address cannot be trusted to mean what any later rule says about it.

### 9.5 Refusal taxonomy — eight codes

| Code | Fields |
|---|---|
| `skp.projection_empty_list` | *(none)* |
| `skp.projection_column_unknown` | `column`, `known_columns` |
| `skp.projection_type_not_admitted` | `column`, `arrow_type`, `detail` |
| `skp.projection_column_is_geometry` | `column` |
| `skp.projection_column_is_identity` | `column`, `id_column` |
| `skp.projection_column_duplicated` | `column` |
| `skp.projection_too_many_columns` | `limit`, `saw` |
| `skp.projection_column_name_not_addressable` | `column`, `detail` |

`known_columns` is comma-joined in the `candidate_columns` form (§8's `skp/0.2` entry); a name
containing a comma is omitted, and the refusal's own `message` states that when it happens (round 17
item 4, stop item 8).

> **Dated note, `skp/0.7` (2026-09-29; §10 Amendment 12, wave-2 A2-1).** The eighth code,
> `skp.projection_column_name_not_addressable`, refuses a column whose bound name does not
> round-trip through this engine's own admission — DuckDB's Arrow export truncated it at U+0000, or
> the name itself carries U+0000. `column` carries the bound name's own bytes; `detail` names which
> of the two facts applies. Checked first among the per-column rules (§9.4's dated note).

> **Dated note, `skp/0.22` (2026-12-25).** The `message` of `skp.projection_type_not_admitted` ends
> `, a dictionary over one of those types, or dates.` (the human's words, approved with
> ADV-2026-12-24-25, item 2), and the wire-only `detail` list ends `or date32)`. A column of Arrow
> type `Date32` is no longer refused by this code, except as the value type of a dictionary.

**Publish's own, separate restriction.** `kernel/src/publish`'s preflight refuses a `Float32` or
dictionary-encoded column at preflight as a **bundle-format restriction** — ADR-017 §4, unedited,
never this section's gate — with `publish.engine` carrying `EngineError::AttributeUnpublishable`'s
Display, rendered from the column's own **source** type, byte for byte identical to
`admit_attribute_type`'s former refusal text for those two types, until B3's `bundle_version`-2 ADR
decides otherwise.

> **Dated note (2026-12-17; no literal change).** The `message` of each of the eight `skp.projection_*` codes now reads as the human worded it at their sitting (AC10); `skp.projection_column_unknown`'s sentence for names left out for a comma is the advisor's (ADV-2026-12-15-07 item 10). No code, no key or value of `fields`, and no order of the checks changes, and each check still runs before any lease or mint. The eight error fixtures under `protocol/skp/tests/data/` carry the new messages; `protocol/data-plane/` has an empty diff. No member of `SkpError` is added, removed or renamed, so the literal §4 item 3 states stands (§4 item 13).

> **Dated note, `skp/0.22` (2026-12-25).** The publish preflight refuses a `Date32` column too, as the
> same bundle-format restriction (`admit_bundle_format`'s `Date32` arm), with `publish.engine`
> carrying `EngineError::AttributeUnpublishable`'s Display, built by
> `spatial_engine::attributes::not_publishable` from the column's source type, with the text a date
> has always had.

### 9.6 Data plane

**Unchanged, empty diff.** The projection rides the ticket mint (§9.4 above); the widened schema
travels inside the Arrow IPC payload's own schema metadata (`attribute_columns`), which this spec has
never put on the control plane. No attribute value crosses it. `protocol/data-plane/` is untouched.

Full design and consequences: `docs/adr/ADR-023-attribute-projection-on-viewport-query.md`
(cited by this section; not itself accepted by this piece — see the preregistration's Header) and
`docs/adr/ADR-021-row-filter-on-viewport-query.md`'s Note 2026-09-24 (the filter namespace widening,
§7.3's own dated note above).

## 10. `record_step`

**B2 piece 1b** (`kernel/B2-1B-RECORDING-PREREGISTRATION.md` §2.2), following ADR-036 §12 (Accepted 2026-10-22) and ADR-006's class 2. Laid out as §9 is.

### 10.1 Version

`skp` is now compared against `"skp/0.23"`, still `==` (§4 item 3); `deny_unknown_fields` stays on every derived struct in both directions (§8's `skp/0.12`, `skp/0.13`, `skp/0.14`, `skp/0.15`, `skp/0.16`, `skp/0.17`, `skp/0.18`, `skp/0.19`, `skp/0.20`, `skp/0.21`, `skp/0.22` and `skp/0.23` entries).

### 10.2 The wire shape

```
{ skp, dataset: DatasetHandle, intent }  →  {}

intent = { action: "filter.apply", params: { filter: Filter | null } }
       | { action: "style.set", params: { property: "fillColor", value: "#rrggbb" | Match } }
       | { action: "style.set", params: { property: "outlineColor", value: "#rrggbb" } }
       | { action: "style.set", params: { property: "fillOpacity", value: <number> } }
       | { action: "style.set", params: { property: "outlineWidth", value: { value: <number>, unit: "px" } } }

Match = { match: { column: <text>, cases: [ { when: <text>, then: "#rrggbb" }, … ], on_null: "#rrggbb", on_unmatched: "#rrggbb" } }
```

`Match` is ADR-017 §5a's categorical match for a colour (`skp/0.13`). It is closed, every member is required, and no other property admits it: a match on `fillOpacity`, `outlineColor` or `outlineWidth` is refused at deserialize.

`Filter` is §7.2's. `filter` is always present, `null` for no filter, and a `params` without it is refused at deserialize, never read as "clear the filter". Any other action, property, unit or value type, and any unknown key, is refused at deserialize. `intent` has the shape of ADR-036 §6's `intent` member. No `actor`, `at`, id or effect crosses the wire: the kernel mints the first three and takes the effect from its action registry. No space or coordinate crosses it either, and `dataset` is the only handle. The response is an empty closed object; no step id is returned, because nothing reads one at this version.

### 10.3 The contract

- **Record only.** The client commits the change in its own state first. The kernel validates the intent, mints the step's `id` and `at`, takes `actor` (`user`) and `effect`, appends one line to the session history, flushes it, and replies. It applies nothing; it holds in memory what the steps last set and a reopen's saved filter. Outside §14, nothing in SKP restores a step; nothing in SKP undoes or replays one.
- **The order of checks:** (1) the version; (2) the catalog entry of the handle; (3) the live check `viewport_query` uses, so a dataset whose session has ended is refused with the end's code; (4) the action; (5) for a `filter.apply` that carries a filter, admission as §7.6 admits it; (6) for `style.set`, the value as the style model admits it, and for a match also compiled against the open's own columns, whose type rule is the renderer's: the column must exist and be a text column; (7) the history's record for the open file, created at its first step; (8) the line's bounds, and its members against the rules the reader holds (ADR-036 §9); (9) one write of the whole line; (10) one flush; (11) the reply. A refusal at (1) to (6) writes nothing. At the first step for an open file, (7) creates the record: its folder, `locations.json` and the history's header line; a refusal at (8) leaves that record and writes no step. A failure at (7) removes what (7) wrote, as far as the operating system allows.
- **A match records its column.** A `fillColor` step that sets a match carries the match in its `intent` as sent, and one `dependencies.fields` entry: the match column, with its type as the open's file schema spells it. A step that sets a colour names no column.
- **The live check is the one ordering point.** A `close_dataset` or a session end that lands after it does not stop the write: the line is true of the open it names. `record_step` takes no lock a close waits on.
- **Not cancellable, no progress, not idempotent:** one write and one flush, no stream or ticket, and each success appends one new step.
- **The flush** asks the operating system to write the line to storage before the reply, as the audit log does. A crash of the application after the reply does not lose the step; a power loss is not claimed to preserve it. Where the history is kept, how it is recovered and when it is cleared are ADR-036 §9's.
- **A failed write stops that history:** each later step for it is refused `skp.session_history_stopped`.
- **Bounds.** A step's line is at most 262,144 bytes and the whole history at most 33,554,432 bytes; a step that would pass either is refused and not written. A line with a member past a bound the reader holds (for example a CRS identifier of more than 4,096 bytes, or more than 1,024 geometry types) is refused `skp.session_history_unwritable` and not written, because the reader stops at the first line it refuses (ADR-036 §9). No wire member carries the figures.

### 10.4 Refusal taxonomy

Reused: `skp.version_unsupported`; `skp.unknown_dataset` (no open dataset with the handle, or its close has begun); `engine.source_changed` and `engine.source_coverage_lost` (the session has ended, by the reason the end recorded); the `skp.filter_*` codes (§7.5) and `engine.connections_exhausted` (a fact about the admission pool, not the predicate), exactly as `viewport_query` returns them.

Five new codes, all minted by the host:

| Code | Fields | When |
|---|---|---|
| `skp.session_history_unwritable` | `detail` | the history could not be created (also when no per-user data directory resolves), locked or written; or the line could not be built, or breaks a rule the reader holds (a member past a bound) and is not written; after a flush failure the bytes may be in the file |
| `skp.session_history_full` | `limit` | the whole history would pass its ceiling |
| `skp.session_history_stopped` | *(none)* | an earlier write to this history failed |
| `skp.step_line_over_ceiling` | `saw`, `limit` | the step's line would pass its ceiling |
| `skp.style_value_not_admitted` | `property`, `detail` | the value is not one the style model admits, is not lowercase `#rrggbb`, or has no canonical spelling; for a match also: its column is not in the open's file or is not a text column, it has no case or more than 64, two cases share a `when`, or a colour in it is not lowercase |

### 10.5 Data plane

**Unchanged, empty diff.** `record_step` opens no stream and mints no ticket.

## 11. `save_project`

**B2 piece 1c, step 1** (`kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` §2.2), following ADR-036 §1 and §4, its Amendment 1, and ADR-006's class 2. Laid out as §10 is.

### 11.1 Version

`skp` is compared against `"skp/0.23"`, still `==` (§4 item 3); `deny_unknown_fields` stays on every derived struct in both directions (§8's `skp/0.13`, `skp/0.14`, `skp/0.15`, `skp/0.16`, `skp/0.17`, `skp/0.18`, `skp/0.19`, `skp/0.20`, `skp/0.21`, `skp/0.22` and `skp/0.23` entries).

### 11.2 The wire shape

```
{ skp, dataset: DatasetHandle, folder: string | null, workspace }  →  { project, history_mark, project_relative }

workspace = { filter: Filter | null,
              clauses: [ { text: <text>, enabled: <bool> }, … ],
              style: <ADR-017 §5a style document>,
              view: { centre: [HexF64, HexF64], zoom: HexF64 } }

history_mark = "written" | "withheld"

project_relative = "carried" | "outside" | "no-canonical-spelling" | "through-link"
```

- **`folder`** is the project folder, an absolute UTF-8 path from the shell's folder picker. It is present only at the first save of an open; a later save of the same open goes to the folder the first one used and ignores it. `null` is "no folder", and the key is always present.
- **`workspace`** has the four members of ADR-036's project file in the file's order, apart from the `crs` of `view`. `filter` is §7.2's `Filter`, always present, `null` for none. `clauses` are the filter clauses in their order, each text as typed; `filter` is what the enabled ones combine to (none: `null`; one: its text; several: each text in brackets, joined by ` AND `, in order). `style` is a JSON object, ADR-017 §5a's style document; this crate does not depend on the renderer, and the kernel reads the object with the renderer's own `parse`. A click selection has no member.
- **`view`** is the point at the middle of the canvas, x then y, in the dataset's space, and the base-2 logarithm of the CSS pixels that one unit of that space spans. Each number is a `HexF64` (§3), so a value the JSON number grammar cannot keep exactly is still saved exactly. `view` carries no `crs`: the kernel writes the space the dataset was admitted in, because the shell holds no hash of its definition to name it with.
- **`project`** is the project's identity, `spatial://project/` and 32 lowercase hex characters (ADR-036 §4). No path crosses in the response.
- **`history_mark`** says whether the session history took the `saved-here` mark. The project file was written in both cases. `withheld` means the history holds no recorded step for this open of the dataset, the recorded steps do not reach the saved workspace, or the history could not take the record move or the line. Where no recorded step applied or cleared a filter, the saved filter is compared with the one the project file held when this open reopened it, or with none for any other open.
- **`project_relative`** says what the project file carries for the data beside its `machine-recorded` locator, as the kernel judged it at this save (ADR-036 §5). `carried`: a `project-relative` locator too. `outside`: the data or the folder could not be resolved at the save, or the data is not under the folder. `no-canonical-spelling`: the data is inside the folder, and its path has no canonical spelling on this machine. `through-link`: the data is inside the folder, and the path it was opened by does not reach it from the folder without a link. In each of the last three the file carries the `machine-recorded` locator only. The save is not refused, and no path crosses.

### 11.3 The contract

- **A first save** needs `folder`, mints the project's identity, and is refused if the folder already holds `project.spatial`. **A later save** of the same open keeps the identity and goes to the same folder; it is refused if the project file there records a lineage, which this version does not keep, or if the reader refuses that file.
- **Every save** judges which locators the file carries for the data, checks the document against the rules the project-file reader holds, and replaces `project.spatial` whole or not at all: a temp file in the project folder, synced, then renamed over the name, with a declared bound on the attempts. A refusal leaves the previous file in place. Only then does the history take its moves: the open is bound to the project, and the record the open already has, if it has one, moves under the project's identity; then a `saved-here` mark is written in the project's record when the recorded steps reach the workspace (for a reopened project, from the filter its file held at the open, §11.2). Each open of a dataset has a record of its own, from its first recorded step, until a save binds it to a project, so a second open of one file that is saved to another folder is bound to its own project, and the mark, when one is written, goes in that project's record. After an `open_project` whose `check` named a difference in `observed`, the recorded time stamp is the state `not-reported` if the saved workspace holds a filter and no `filter.apply` step has been recorded since that open, or holds a `fillColor` match and no `style.set` step on `fillColor` has been recorded since that open (ADR-036 §5 and its amendment on the time stamp).
- **The history does not undo a save.** If the history cannot take its moves the save stands and the reply says `withheld`.
- **The order of checks:** (1) the version; (2) the catalog entry of the handle; (3) the live check `viewport_query` uses; (4) the workspace as the project file would hold it; (5) the save, in the order above. A refusal writes no project file.
- **Not cancellable, no progress, no stream or ticket.**

### 11.4 Refusal taxonomy

Reused: `skp.version_unsupported`; `skp.unknown_dataset`; `engine.source_changed` and `engine.source_coverage_lost`, exactly as §10.4 gives them.

Five new codes, all minted by the host:

| Code | Fields | When |
|---|---|---|
| `skp.project_folder_not_given` | *(none)* | `folder` is `null` and no save of this open has chosen a folder |
| `skp.project_folder_holds_project` | `folder` | a first save into a folder that already holds `project.spatial`; nothing was written |
| `skp.project_file_unwritable` | `detail` | the project folder cannot be read, or a file of the save (the project file or a file of the project's machine store) could not be read or written |
| `skp.project_file_refused` | `path`, `rule` | a member of the workspace or of the project file built from it breaks a rule its reader holds, or the project file there is one the reader refuses, or no reference can be bound to the open; `path` names the member. From `skp/0.14` a machine store file's refusal is `skp.project_machine_record_refused` (§12.4) |
| `skp.project_lineage_not_kept_by_this_version` | *(none)* | the project file there records a lineage, which this version does not keep |

From `skp/0.14`, one code more, which a later save can give: `skp.project_file_names_another_project` (`project`, `found`). The project file in the open's folder names another project than the open's own; `found` is the identity it names. Nothing was written, and the file is as it was. No folder and no path crosses.

### 11.5 Data plane

**Unchanged, empty diff.** `save_project` opens no stream and mints no ticket.

## 12. `open_project`

**B2 piece 1c, step 2** (`kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` §2.2 and Amendment 43), following ADR-036 and §11. Laid out as §11 is.

### 12.1 Version

`skp` is compared against `"skp/0.23"`, still `==` (§4 item 3); `deny_unknown_fields` stays on every derived struct in both directions (§8's `skp/0.14`, `skp/0.15`, `skp/0.16`, `skp/0.17`, `skp/0.18`, `skp/0.19`, `skp/0.20`, `skp/0.21`, `skp/0.22` and `skp/0.23` entries).

### 12.2 The wire shape

```
{ skp, folder: string, cancel_key, answer: null | "copy" | "same", relink: null | string,
  set_aside_file_id: bool }
    →  { opened } | { question } | { not_found }        (one member, externally tagged)

opened    = { project, dataset: DatasetHandle, session: SessionRef, workspace, view, check, lineage }
question  = { kind: "copy-or-same" }
not_found = { file_name: string | null }

workspace = as §11.2
view      = { state: "applies" } | { state: "saved-in-another-space", basis }
check     = { observed: [ "size" | "mtime" | "footer-length" | "footer-hash", … ],
              admission: [ "crs" | "identity", … ] }
lineage   = { folder_file, previous_file }
folder_file   = "absent" | "not-read" | "recorded" | "recorded-with-lines-after"
              | "not-the-recorded-one" | { refused }
previous_file = null | "absent" | "used" | "not-the-recorded-one" | { refused }
refused   = { reason: "over-bound", line: n | null, limit } | { reason: "damaged", line }
          | { reason: "unreadable" } | { reason: "through-link" }
```

- **`folder`** is the project folder, an absolute UTF-8 path. **`cancel_key`** is client-minted (§3). **`answer`** and **`relink`** are always present, `null` for none; any other `answer` is refused at deserialize, as is every unknown word of this section.
- **`project`** is the identity of the project that is open: the file's, or a new one after the answer `copy`. `dataset` and `session` are what `open_dataset` returns for the data.
- **`workspace`** is the project file's, in §11.2's shape, `view` included. **`view`** says whether that saved view applies: `applies` when the space it was saved in equals the space the data is admitted in. Otherwise `basis` names both spaces by identifiers and hashes, and no path. In each identifier in it, every control character is replaced by U+FFFD, and an identifier then over 256 bytes is cut on a character boundary within them and marked with ` [cut]`, so that it is at most 262 bytes.
- **`check`** states facts and no consequence. `observed` holds the words of the engine's own comparison (`size`, `mtime`, `footer-length`, `footer-hash`) and `admission` holds `crs` and `identity`. Both lists are empty exactly when no compared component differed, which does not say that the file is the same one. Names cross, never a recorded or a present value.
- **`lineage`** holds two facts about the lineage files and no line of either. `folder_file` is the folder's file against the lineage the project file records; `previous_file` is the one kept on this machine, `null` when there was none to look for. `refused` carries the reason and, where there is one, the line number, and never the rule's text. Where two lines break rules, the first in the file's order is named.
- **`file_name`** is the last name of the missing file, never a path, and `null` when no location is recorded for the dataset. Every control character in it is replaced by U+FFFD, and a name then over 256 bytes is cut on a character boundary within them and marked with ` [cut]`, so that it is at most 262 bytes.

### 12.3 The contract

- **Two calls, no state between them.** The kernel keeps nothing between the first call and the second. A `question` or a `not_found` is answered by calling again, with `answer` or with `relink`.
- **`question`** means the folder is not one the machine remembers for the project, and the folder it remembers first still holds a project file of this identity, or one the reader refuses, or cannot be read, it or its project file. Nothing was written. The answer `copy` mints a new identity into this folder; the answer `same` is remembered for this folder.
- **The data** is found by the project-relative locator the file carries, through the resolver's check, which refuses a locator it cannot resolve; otherwise by the location this machine's store holds for the dataset, and a location that is absent, or whose file is missing, is `not_found`.
- **A `relink`** is an absolute UTF-8 path to a file the client chose after a `not_found`, or after a refusal as `skp.project_target_unresolvable` that names a `locator`. It is used in place of every locator the project file carries, and the resolver's check is not made on it. It replaces the dataset's entry in the machine store whatever the entry held. The project file keeps its locators until a later `save_project` judges them again (§11.3), so a call without a `relink` before that save is refused again while the file is not at the place the locator records.
- **The open** is `open_dataset`'s, with the claims the project file recorded, the request's `cancel_key` and, from `skp/0.16`, the request's `set_aside_file_id`. That member is the caller's choice at this call alone: the project file records nothing of it, so a project saved after an open made by that choice refuses the file's own `id` column again at its reopen, and opens on the session tier only if the choice is made again. A project is open once at a time within one user's machine store, where its lock is kept: a reopen of a project whose lock another open holds is refused as `skp.project_open_elsewhere`. The lock does not reach another user's store on the same machine.
- **The machine.** Wherever §12 says "the machine" or "this machine", it means one user's machine store: the `spatial-ide/projects` folder in the per-user data directory, with one folder for each project identity, holding that identity's `folders.json`, `locations.json`, `open.lock` and the lineage file kept on this machine. Another user of the same computer has a store of its own, which this user's calls neither read nor write.
- **No reply carries a path.** A refusal may name the request's own `folder` or `relink` as sent, a locator's JSON path and its segment as the project file spells it, a machine-store file by its fixed name, and an identity. One exception: an engine refusal keeps the engine's own message, unedited (§5), and that message may name the path the engine was given.
- **Cancellable**, through `cancel` and the request's `cancel_key`, as `open_dataset` is, and not progress-reporting. A key that a live `open_dataset` or `open_project` call holds is refused as `skp.cancel_key_in_use`. A cancel that the call sees before the engine's open returned refuses it as `engine.cancelled`. The call looks between its steps, so a `question`, a `not_found` or another refusal already decided can still be the reply. A cancel after the engine's open returned a dataset is not seen: the call goes on as it would with none.

### 12.4 Refusal taxonomy

Reused: `skp.version_unsupported`; `skp.malformed_cancel_key`; `skp.cancel_key_in_use`; `skp.unknown_dataset`; `engine.cancelled`; the engine's refusals of the open, exactly as §5 gives them; and `skp.project_file_refused` and `skp.project_file_unwritable`, as §11.4 gives them. `skp.project_file_refused` here is a member of the project file the reopen reads, or of the document a copy would write, that breaks a rule its reader holds.

Eight new codes, all minted by the host. A ninth, `skp.project_file_names_another_project`, is a refusal of `save_project` and is in §11.4.

| Code | Fields | When |
|---|---|---|
| `skp.project_file_unreadable` | `detail` | `project.spatial` could not be read; `detail` is the operating system's error text |
| `skp.project_machine_record_refused` | `file`, `rule` | `folders.json` or `locations.json` breaks a rule its reader holds |
| `skp.project_known_folders_full` | `project`, `count` | the machine remembers `count` folders for the project, and no more can be added |
| `skp.project_open_elsewhere` | `project` | another open holds the project, in this process or in another |
| `skp.project_machine_store_failed` | `detail` | this machine's store for the project could not be used; `detail` is a file's fixed name, a colon and the error's text, or, from the shell's `open_project` binding when no per-user data directory resolves, `no per-user data directory is available` |
| `skp.project_target_unresolvable` | `folder`; or `locator` and `segment`; or `locator`; or none | the project folder, or a segment of the data's locator, cannot be resolved; the last form is a data path that is not Unicode |
| `skp.project_target_through_link` | `locator`, `segment` | a segment of the data's locator is a link, which is not followed |
| `skp.project_target_wrong_kind` | `locator`, `segment`, `expected` (`folder` or `file`) | a segment of the data's locator is not a folder, or the last is not a regular file |

An engine refusal at a reopen can say "the caller asserted" where the claim was the project file's, and `skp.unknown_dataset` from the reopen's own check after its open says "or never opened this session", which needs a close of a handle the client never received inside one call. Both messages stand as the engine and the host write them.

### 12.5 Data plane

**Unchanged, empty diff.** `open_project` opens no stream and mints no ticket.

## 13. `list_recoverable`

**B2 piece 1c, step 3** (`kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md` §2.3 and §2.4, as its amendments leave them), following ADR-036 §9 and §12. Laid out as §12 is. §14 and §15 are the other two commands of the offer.

### 13.1 Version

`skp` is compared against `"skp/0.23"`, still `==` (§4 item 3); `deny_unknown_fields` stays on every derived struct in both directions (§8's `skp/0.18`, `skp/0.19`, `skp/0.20`, `skp/0.21`, `skp/0.22` and `skp/0.23` entries).

### 13.2 The wire shape

```
{ skp, dataset: DatasetHandle | null }  →  { records: [ record, … ], more: bool }

record = { record: string, file_name: string | null, last_step_at: string | null, steps: n, data }
data   = { state: "found" } | { state: "not-found" }
       | { state: "cannot-be-offered", reason: "no-step" | "later-version" | "locations-refused" }
```

- **`dataset`** is always present: `null` for a start's list, or the handle of an open that `open_project` replied with for that open's project's record.
- **`record`** is the name of the record's folder in the session store: `unsaved-` and 32 lowercase hex characters, or 32 lowercase hex characters. A name, never a path.
- **`file_name`** is the last name of the data file that the record's `locations.json` holds for the record's dataset, `null` where none is read. Every control character in it is replaced by U+FFFD, and a name then over 256 bytes is cut on a character boundary within them and marked with ` [cut]`, so that it is at most 262 bytes. **`last_step_at`** is the `at` of the last step the reader keeps, and **`steps`** the count of kept steps; both are `null` and `0` for a record that cannot be offered. No reply carries a path.
- **`more`** is `true` when a record was left out of the list: the list is at its bound, or the kernel could not decide whether another record is its twin.

### 13.3 The contract

- **A start** (`dataset` `null`) lists the `unsaved-` records of runs that ended without `end_session`: a run that ended normally clears its own. It skips the records this run holds, a folder with no `history.jsonl` or an empty one, and a record whose history another run holds locked (never read, listed or counted). At most 64 records are taken, in name order; `<hex>` folders never count. An `unsaved-` record whose project's `<hex>` folder holds the same `locations.json` and the same first step is that project's record that a save moved, and is not listed: it is offered at the project's open. A project's record that this run holds is no candidate and is not probed, so an `unsaved-` record whose twin this run holds is listed. When that check cannot be made, the record is withheld and `more` is `true`.
- **At an open** (`dataset` a handle) it lists the record of the project the open was reopened as, if the run does not hold it, and not the others. It clears that record when it holds nothing the project's file lacks: the header's `actions` is not over this kernel's, the kept lines hold a `saved-here` mark and no step after the last one and no `restored` mark, and the reader found no failing line but a torn last one. A folder with no `history.jsonl` is cleared too, with its `locations.json` and any temporary history. A record cleared for what it holds takes its twins with it: of the first 256 `unsaved-` records in name order, those whose `locations.json` is the same, whose history has a header the reader accepts, and whose kept steps are the first kept steps of this one (or neither holds a step). A twin is left when a live run holds it, when its history is empty or cannot be locked or read, or when it is past those 256. Each removal's failure is ignored, and nothing is listed for what is cleared. A record with no step after its last mark and a failing line with bytes after it is listed `cannot-be-offered`, `no-step`. A folder that is not there, a history of 0 bytes and a record a live run holds are left as they are.
- **A start's listing removes nothing, and no listing opens the data.** At a start, `found` and `not-found` come from the file system's `metadata` of the place `locations.json` holds, taken after every lock is released. They are facts of the moment: the open at `recover_session` is the check. At an open, a record that is offered is `found`, with no look at the data file's place: the reopen that gave the handle opened the project's data, wherever it found it, and `recover_session` with that handle opens nothing and refuses a record whose dataset is not the open's.
- **`cannot-be-offered`** is a record that is listed with Discard only: `no-step` (the reader keeps no step, or the history could not be opened, locked or read), `later-version` (the header's `actions` is over this kernel's, or the history holds a `restored` mark) or `locations-refused` (the record's `locations.json` is refused or holds no entry for its one dataset). It stays where it is until it is discarded.
- **A store that cannot be read.** At a start, when the session store's folder is there and cannot be read, the list is refused `skp.session_history_unwritable`, its `detail` `read_dir: ` and the error's text: an empty list would say that no record was left out. When nothing is there at the store's path, the store holds no record, and the reply is an empty list with `more` `false`.
- **Not cancellable, no progress:** one pass over the store's folders.

<!-- The first sentence of the bullet "A start", above, speaks of ordinary use. One case outside it: a save moves this run's `unsaved-` record to the project's `<hex>` folder and then removes the old folder's files, and a failure of that removal is not an error (kernel/src/session_history.rs, the save's move). If the history's removal fails, the folder that is left is an `unsaved-` record of this run, which is still going, with no lock on it and not among the names this run holds. A start's list asked later in the same run, as after a reload of the page, lists it, since the project's record this run holds is no candidate. Recover then opens the same changes a second time, and Discard removes the leftover. Ordinary use does not reach this: it needs a file removal to fail. -->

### 13.4 Refusal taxonomy

Reused: `skp.version_unsupported`; `skp.unknown_dataset` (a handle given that no open dataset has); `skp.session_history_unwritable`, with the code and the field §10.4 gives it, when no per-user data directory resolves, and at a start when the session store's folder is there and cannot be read (§13.3). The four `skp.recoverable_record_*` codes are §14.4's and §15's, and this command returns none of them.

### 13.5 Data plane

**Unchanged, empty diff.** `list_recoverable` opens no stream and mints no ticket.

## 14. `recover_session`

**B2 piece 1c, step 3**, laid out as §13 is.

### 14.1 Version

`skp` is compared against `"skp/0.23"`, still `==` (§4 item 3); `deny_unknown_fields` stays on every derived struct in both directions (§8's `skp/0.18`, `skp/0.19`, `skp/0.20`, `skp/0.21`, `skp/0.22` and `skp/0.23` entries).

### 14.2 The wire shape

```
{ skp, record: string, cancel_key, dataset: DatasetHandle | null }
    →  { dataset: DatasetHandle, opened: null | { session: SessionRef, check }, steps: [ StepIntent, … ] }

check = { observed: [ "size" | "mtime" | "footer-length" | "footer-hash", … ], admission: [ "crs" | "identity", … ] }
```

- **`dataset`** is always present. `null` for an `unsaved-` record, where the kernel opens the data; a handle for a project's record, where the handle is the open `open_project` replied with.
- **`opened`** is present exactly when the kernel opened the data; `session` and `check` are those of `open_project` (§12.2).
- **`steps`** are the last step the record holds for each key of the filter, `fillColor`, `outlineColor`, `fillOpacity` and `outlineWidth`, in that order and for the keys a step set, each in the shape of §10.2's `intent`. The kernel applies none of them; the client does, and records nothing.

### 14.3 The contract

- **The order of checks:** (1) the version and the record's name, which must be one of the two shapes of §13.2, else `skp.recoverable_record_unknown`; (2) this run holds the record or is working on it: `skp.recoverable_record_unknown`; (3) the lock (held by another run: `skp.recoverable_record_locked`), the read of the history and the judgement a start's list makes of a record (so a project's record with no step after its last `saved-here` mark, which a list at an open clears, leaves out while a live run holds it, or lists `cannot-be-offered`, is not refused for that), refused as `skp.recoverable_record_refused` for a record that cannot be offered, and the record's one dataset; for an `unsaved-` record the twin check of §13.3 for this record alone (a twin: `…_unknown`; a twin another run holds, `…_locked`; a project's record this run holds is taken for no twin); (4) the open, and its `check`; (5) the history cut to its kept steps; (6) the record joins this run's.
- **A null `dataset`** opens the data as `open_dataset` does, with the claims the header holds, under `cancel_key`, which `cancel` reaches as it does for `open_dataset`. **A handle** must be an open of the record's project (reopened as that project), of the header's dataset, holding no record and bound to no project; otherwise `skp.recoverable_record_not_for_this_open`.
- **The cut.** The history is cut to the steps the reader keeps and the handle is left at the new end, so that the next step chains from the last kept one. A failure of that cut is `skp.session_history_unwritable` with a `detail` naming `set_len`, `seek` or `sync_all`, and the open the call made is closed. Every refusal after the open closes it and releases the record's lock; the record is left as it was, except after a failure of the cut's seek or sync_all, which can leave the history already cut to its kept steps.
- **Twins.** For a project's record, once the open is checked and before the cut, its twins (§13.3) are removed. A record a live run holds, this run's included, is left, and nothing is refused for it. For an `unsaved-` record nothing is removed: step (3)'s twin check only refuses. A refusal of the cut leaves the twins removed: the record holds every line they held.
- **Cancellable** as `open_dataset` is, and not progress-reporting. A cancel the call sees before the engine's open returned refuses it as `engine.cancelled`.
- **No reply carries a path.** A refusal names the record's name as sent (control characters replaced and cut as §13.2's `file_name` is) and a file by its fixed name. One exception: an engine refusal keeps the engine's own message, unedited (§5), and that message may name the path the engine was given, which for a null `dataset` is the place the record's `locations.json` holds.

### 14.4 Refusal taxonomy

Reused: `skp.version_unsupported`; `skp.malformed_cancel_key`; `skp.cancel_key_in_use`; `skp.unknown_dataset`; `engine.cancelled`; the engine's refusals of the open, exactly as §5 gives them; `skp.session_history_unwritable`, as §10.4 gives it.

Four new codes, all minted by the host; §15 also returns the first two:

| Code | Fields | When |
|---|---|---|
| `skp.recoverable_record_locked` | `record` | another run holds the record's history; or, at the twin check, another run holds the history of a project's record whose `locations.json` is the same |
| `skp.recoverable_record_unknown` | `record` | the name is not one of the two shapes; there is no such record; this run holds it or is working on it; or it is a twin of a project's record |
| `skp.recoverable_record_refused` | `record`, `file`, `rule` | the record cannot be offered: `file` is `history.jsonl` or `locations.json` and `rule` says which rule |
| `skp.recoverable_record_not_for_this_open` | `record` | the handle is not an open of the record's project and dataset, or the open holds a record or a binding |

### 14.5 Data plane

**Unchanged, empty diff.** `recover_session` opens no stream and mints no ticket.

## 15. `discard_recoverable`

**B2 piece 1c, step 3**, laid out as §13 is.

### 15.1 Version

`skp` is compared against `"skp/0.23"`, still `==` (§4 item 3); `deny_unknown_fields` stays on every derived struct in both directions (§8's `skp/0.18`, `skp/0.19`, `skp/0.20`, `skp/0.21`, `skp/0.22` and `skp/0.23` entries).

### 15.2 The wire shape

```
{ skp, record: string }  →  {}
```

### 15.3 The contract

- The name is checked as §14.3's step (1) checks it, and a record this run holds or is working on is `skp.recoverable_record_unknown`. The kernel then takes the history's lock without waiting (another run holds it: `skp.recoverable_record_locked`), removes `history.jsonl` and `locations.json` under it, drops the handle and removes the folder. A folder whose removal fails stays and is not an error; a file whose removal fails is `skp.recoverable_record_refused`.
- It removes the one record it is given and, for a project's record whose history it can read, its twins (§13.3) before its own files, with the listing's conditions not checked again; for an `unsaved-` record it looks for no twin. Not cancellable, no progress, not idempotent: a second call finds no record.

### 15.4 Refusal taxonomy

Reused: `skp.version_unsupported`; `skp.session_history_unwritable`, as §10.4 gives it (no per-user data directory resolves). `skp.recoverable_record_locked`, `skp.recoverable_record_unknown` and `skp.recoverable_record_refused` are §14.4's.

### 15.5 Data plane

**Unchanged, empty diff.** `discard_recoverable` opens no stream and mints no ticket.
