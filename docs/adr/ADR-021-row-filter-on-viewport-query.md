# ADR-021 — A Row Filter on `viewport_query` (SKP v0.1)

**Status:** **Accepted — 2026-08-13, by the human**, carrying the acceptance condition below.
Immutable from this acceptance; corrections are dated corrigenda. It was implemented ahead of
acceptance under already-accepted ADR-004's license and within `docs/07`'s Prototype hero-slice
scope, the ADR-019/ADR-020 precedent (all three were implemented as Proposed code before their own
acceptance — the same standing on which `protocol/data-plane`'s WebSocket adapter itself proceeds
under ADR-012's still-provisional status). With acceptance, the pre-acceptance prohibitions lift:
the surface may now be described as SKP v0.1 and is subject to whatever conformance SKP-V0 defines.

**Acceptance condition (human, 2026-08-13 — binding):** the named batches-may-be-empty shortfall
below **carries forward as a binding obligation on the filter-panel cut**. Before any user-facing
filter UI ships, the panel must present **liveness and a working cancel affordance during
zero-batch filtered scans** — indeterminate progress plus a cancel that actually cancels is the
acceptable interim. True scan-progress reporting remains the named debt against **SKP-V0 §4.5**,
to be resolved there or explicitly re-deferred with a stated reason; it is never silently dropped.
A user typing a selective filter and staring at a silent canvas is `docs/01` principle 7 bleeding
through a UI we chose to ship, and this condition exists to prevent exactly that.
**Drafted by:** the architect design consult for the `cut/sql-filter` branch (2026-08-13), per
CLAUDE.md's architect-first workflow rule, filed from that consult's skeleton by this cut's own P6
docs piece.
**Related:** ADR-004 (control/data-plane split), ADR-006 (undo classes — this decision is class 1),
ADR-010 rule 6 (declared ceilings), ADR-016 (stable feature identity — the identity-alias refusal
this ADR names is written against ADR-016 §3's `Mapped` identity), ADR-019 (control-plane admission
tickets — the ticket this decision rides), `docs/09` (the security boundary this decision's
Consequences carries), `docs/11` (typed resources, ResourceRef — why this decision is deliberately
not one), `SKP-V0.md` §7 (the wire-level document this ADR's Decision underlies).

## Context

`docs/07`'s Prototype hero slice is "open a 5 GB GeoParquet → filter in SQL → style it → publish a
static interactive bundle." The second verb, filter in SQL, had no SKP surface: `viewport_query`
admitted a bounding box and a row limit, nothing that lets a caller narrow *which rows* stream at
all. The cut this ADR documents (`cut/sql-filter`) built that surface, admission for it, and its
composition into the engine's own query text.

Three facts bounded the design before any code was written:

1. **A predicate is caller-authored SQL text reaching a control-plane command.** Unlike a bbox
   (four floats) or a limit (one integer), a predicate's *shape*, not just its value, is untrusted
   input — the same class of surface `docs/09`'s posture treats as needing an explicit boundary, not
   an implicit trust that whatever a caller sends is safe to compose into a query.
2. **`docs/11`'s ResourceRef model and ADR-016's "stability across reopen" question are both
   unsatisfied.** A filtered result cannot be a new addressable, reproducible resource without
   answering questions this ADR does not attempt (see "What this ADR does not decide").
3. **No performance claim can attach to this slice.** `docs/07`'s ZERO-performance-claims scope for
   this op, and ADR-011's still-unmeasured status, both apply; nothing here is a `docs/08` claim.

## Decision

**`viewport_query` gains one optional parameter, `filter: Option<{predicate: String, dialect:
String}>`. No new command. No derived-dataset handle.**

1. **Parameter shape, not a new command or a derived handle.** A `sql` command, or a command that
   returns a handle naming "this dataset, filtered," were both considered and rejected: `docs/11`'s
   ResourceRef model and ADR-016's reopen-stability question are unsatisfied for anything that would
   need to be reproducible or stable across a session — a handle would claim resource-hood this slice
   cannot back. A parameter on the command that already streams rows makes the filter exactly what it
   is: a per-request shaping of one `viewport_query` call, never a new addressable thing.
2. **Version: `skp/0.1`, compared with `==`.** `skp/1` stays RESERVED for `docs/07`'s 1.0 freeze.
   Every fixture on both the Rust and TypeScript sides of the wire was updated in the same commit
   that bumped the literal, and `deny_unknown_fields` stays on every derived struct in both
   directions — schema evolution happens exactly once, as a version bump, never as a tolerant reader.
3. **`predicate` is a boolean expression, never a statement and never a `SELECT`.** The dialect field
   exists so a future second dialect gets its own version string rather than silently changing what
   `duckdb-expr/0` means; v0.1 admits exactly one value.
4. **Composition rule, stated as a string and tested as one**: `WHERE (<predicate verbatim>) AND
   <bbox> [AND <ranges>]` — exactly two transformations (one added paren pair, predicate leftmost).
   Every condition the query plan itself contributes is `AND`-appended after the predicate, never
   before. The predicate's text is never rewritten, normalized, or case-folded.
5. **Namespace rule**: `describe.schema` minus the geometry column minus any column whose type is not
   admitted for filtering — an unqualified name; the predicate never names a table, and it may never
   reference the geometry column (a predicate selects rows, it does not touch geometry — no `ST_*`,
   no CRS name, no reprojection is reachable through this surface at all).
6. **Three-stage validation, pre-lease and pre-mint, on `spawn_blocking`, each stage gating the
   next**, with **DuckDB's own parser** (`json_serialize_sql`) doing the structural parse — a second
   SQL grammar (a hand-rolled lexer) is not admitted, at any stage:
   1. *Structural admission* — the predicate is parsed by DuckDB itself and the returned expression
      tree is walked against a declared, allowlist-shaped construct list; every match arm names an
      admitted construct, and the final arm of every match refuses whatever it cannot name.
   2. *Namespace admission* — every column name the walk collected is checked against the dataset's
      resident schema (rule 5).
   3. *Bind admission* — the predicate is prepared against a zero-row, typed surrogate relation, and
      its inferred type is asserted `BOOLEAN`; an implicit coercion (int-to-bool or otherwise) is
      refused rather than silently accepted, per `docs/01` principle 8.
7. **Declared ceilings** (ADR-010 rule 6, declared not discovered): a byte ceiling on the predicate's
   own text, checked before the text ever reaches DuckDB's parser, and a depth ceiling on the parsed
   expression tree, checked during the walk. Two independent ceilings because they bound two
   different things: redundant grouping parentheses cost the parsed tree zero extra depth (measured),
   so a "paren bomb" built purely of nesting is caught by the byte ceiling, not the depth one; the
   depth ceiling instead bounds genuine nesting (`NOT`-chains, alternating `AND`/`OR` behind explicit
   parens) independent of text length.
8. **Eleven `skp.filter_*` refusal codes, exhaustive, no wildcard arm**: `filter_dialect_unsupported`,
   `filter_unparsable`, `filter_not_a_single_expression`, `filter_construct_not_admitted`,
   `filter_unknown_column`, `filter_column_not_filterable`, `filter_identity_alias_ambiguous`,
   `filter_not_boolean`, `filter_too_long`, `filter_too_deep`, `filter_rejected_by_binder` — each
   with its own named fields (`SKP-V0.md` §7.5's table). A twelfth failure mode is a build error
   until it is mapped into this list by name, the same discipline `error_of` already applies to
   `EngineError`; nothing here is a `String`-flattened catch-all.
9. **A differential two-sentinel admission probe closes the composition-escape class.** The predicate
   is parsed *twice*, wrapped with two distinct sentinel comparisons (`... AND 1=1` /
   `... AND 2=2`) standing in for the real `AND <bbox>` composition always supplies in that position,
   and admission requires both parses to independently resolve to a top-level `AND` ending in *their
   own* sentinel, with every operand before it identical between the two parses. **The escape this
   closes**: a predicate whose own text closes the admission wrapper's paren early — via an
   unbalanced paren, a trailing `--`/`;--` comment, or a forged trailing `1=1` of its own — can pass
   a naive structural check and then *reassociate* once real composition's own `AND <bbox>` lands
   after it, bypassing the bbox condition or eating the query's own `LIMIT` entirely. This was found
   and closed across **three adversarial reviews** of this cut (a paren/comment escape against the
   original bare wrapper; a comment-forgery escape against a first, single-sentinel fix; a third,
   independent adversarial re-review — 16 escape attempts refused, 10 legitimate predicates composed
   and streamed end-to-end with zero bbox bypasses and zero limit drops — that found no further
   survivor). The soundness argument is structural, not enumerative: the two wrapped probe texts
   differ only in their sentinel's own trailing digits, so a rightward escape truncates or
   reassociates both probes at the *same* textual position, and no single predicate text can
   independently end in both sentinels' distinct values at that position.
10. **Zero data-plane change.** The predicate rides the ticket mint (ADR-019); `TAG_START` stays
    ticket-only; the diff under `protocol/data-plane/` for this whole cut is empty, confirmed by
    `git diff` both before and after.

## Consequences

- **Security property (human-directed record): the predicate-admission parser is statically linked,
  and admission performs no runtime extension fetch of any kind.** Admission's structural stage
  (`json_serialize_sql`) runs on untrusted, caller-authored SQL text on the control path, and it must
  acquire its own parser at **build time**, never via DuckDB's runtime extension autoload — autoload
  would make the *first* admitted predicate cause a filesystem write to the extension directory and,
  for a non-bundled extension, a network fetch, which is an unacceptable runtime dependency for a
  component whose entire job is to bound what untrusted input can do. `engine/Cargo.toml` links
  DuckDB's own `json` feature statically (`duckdb = { features = ["bundled", "parquet", "json"] }` —
  no new crate, more of DuckDB's own vendored sources) specifically so `json_serialize_sql` is a
  build-time-resident, built-in function; a CI failure surfaced the latent runtime fetch (a fresh
  runner's extension-autoload attempt failing "Access is denied"), but the property recorded here is
  the reason for the fix, not the red build that happened to reveal it.
- **The construct allowlist is the `docs/09` boundary that stops a dataset-scoped grant from becoming
  arbitrary local-file read.** A capability grant that authorizes "read dataset A" must not become
  "read any local file" because a filter predicate can name `read_csv('c:/...')` or any other table
  or scalar function in a subquery — refusing every subquery and every function call outside two
  small, named sets (arithmetic, `LIKE`/`ILIKE` with a literal pattern) is what keeps that promise;
  this is a `docs/09` security boundary, not a style preference, and the code says so at the
  refusal site.
- **ADR-006 class 1 (pure transform).** A filter selects rows; it never mutates the workspace, never
  performs a side effect, and is fully replayable from its own predicate text — nothing here is
  undoable because nothing here is a workspace mutation, an external side effect, or anything ADR-006
  classes above 1.
- **Named batches-may-be-empty shortfall, not papered over.** A selective predicate over a large file
  can emit no batches for a long time. Progress on `viewport_query` is data-plane-batches-only
  (`SKP-V0.md` §4 item 5) — there is no other progress signal a filtered scan can emit — so `docs/01`
  principle 7's progress clause is **unmet** for a filtered scan whose predicate matches late, and
  `docs/08`'s first-pixels budget is **structurally unreachable** for such a predicate: there is
  nothing to measure "first pixels" against until a matching row is found. This is a property of the
  surface, not a bug to be silently absorbed.
- **Identity, CRS, and geometry are unchanged.** A filter selects rows; it never re-keys a projection
  (`AdmittedPredicate` composes into an existing `SELECT`, never a new one), never reprojects, cannot
  name a CRS, and admits no `ST_*` construct — the geometry column itself is refused as a filterable
  column outright (`skp.filter_column_not_filterable`).
- **New control-plane attack surface: caller-authored SQL text, now bounded rather than absent.**
  Before this ADR, `viewport_query`'s only caller-controlled text was a dataset name already resolved
  through the catalog. Predicate text is a materially different kind of input — the allowlist,
  namespace check, bind check, declared ceilings, and the differential sentinel probe together are
  what bound it, not any single one of them alone.
- **Cancellation is unchanged and stays a property, not a timed claim.** ADR-018's instant labels
  apply exactly as before; a filtered stream's cancellation reaches the producer the same way an
  unfiltered one does, asserted as REACHED, never as a duration.

## What this ADR does not decide

- **Derived views or a `ResourceRef`-shaped handle for a filtered result.** `docs/11`'s typed-resource
  model and ADR-016's "stability across reopen" question are both unsatisfied; a filter stays a
  per-request parameter, never a named, addressable thing.
- **Materialization of a filtered result** to any store, cache, or intermediate file.
- **Full `SELECT` support** — projection lists, aggregation, joins, or any construct beyond a single
  boolean expression over one dataset's own admitted namespace.
- **Spatial predicates.** No `ST_*` construct is admitted; a predicate cannot reference geometry at
  all, filterable or otherwise.
- **A general, extensible function allowlist.** The two named sets (arithmetic, `LIKE`/`ILIKE`) are
  fixed by this ADR, not a starting point for an open-ended admitted-function registry.
- **A `sql` command**, or any surface broader than one optional parameter on one existing command.
- **MCP exposure.** Nothing here says a predicate parameter is reachable from, or safe to expose to,
  an AI agent or any MCP adapter — `docs/04`'s AI/MCP architecture is untouched by this decision.
- **Predicate persistence** — in a project file, a lineage record, or anywhere durable. A predicate
  lives for the lifetime of one `viewport_query` call and nowhere else.
- **Any performance claim.** No number, no "fast," no `docs/08` conformance claim of any kind — this
  ADR's Context states why none is made, and the named shortfall above states the one property that
  is structurally unmeasurable for a late-matching predicate, not merely unmeasured yet.

## Open

- **The filter-panel liveness/cancel obligation** — the acceptance condition above. Binding on the
  filter-panel cut before any user-facing filter UI ships; the SKP-V0 §4.5 scan-progress debt it
  points at is resolved there or explicitly re-deferred with a reason, never dropped.
- **macOS/Linux hardware validation** for the surface this predicate composes against — inherited
  from `docs/07`'s own still-open item, not reopened or narrowed by this ADR.

*(Resolved at acceptance: the pre-acceptance "may not be described as an SKP capability / no
conformance claim" restriction — lifted 2026-08-13 by acceptance.)*

## Amendment 2026-09-15 — the no-runtime-fetch property is held by configuration, not only by content

*Appended under the human's ruling of 2026-09-15 (`DECISIONS-PENDING.md`, "RULED 2026-09-15 —
question round 2", Item 2). The text above is unchanged.*

The Consequences bullet "Security property" records that admission's parser is statically
linked and that admission performs no runtime extension fetch. On 2026-09-15 the LOD spike's
route-A check (`spikes/lod-feasibility/README.md`, "Route A static bundling") surfaced that the
vendored `libduckdb-sys 1.10505.0` compiles DuckDB with `DUCKDB_EXTENSION_AUTOINSTALL_DEFAULT`
and `DUCKDB_EXTENSION_AUTOLOAD_DEFAULT` set to `"1"` (`build_bundled_cc.rs:96-97`): the property
held by content — `json` built in — while every product engine connection still permitted DuckDB
to autoload, and autoinstall from its repository, any known extension on DuckDB's autoload list on
first reference. From this amendment the engine sets `autoinstall_known_extensions=false` and
`autoload_known_extensions=false` on every connection it opens on a product path — one statement,
`CONFIGURE_SQL` (`engine/src/pool.rs:185-187`), applied by `configure_connection`
(`engine/src/pool.rs:199-201`) at both product open sites, the pool's `configure_new` and
`engine/src/layout.rs:269` — asserted fail-closed on every lease class
(`every_lease_class_opens_with_extension_autoload_and_autoinstall_off`,
`a_known_extension_reference_fails_closed_on_every_lease_class`), with the retained
`enable_geoparquet_conversion=false` guarded by
`the_shared_configuration_sets_all_three_settings_on_a_fresh_connection`. The property now reads:
**the admission parser is statically linked AND DuckDB's extension autoload and autoinstall are
disabled by configuration on every connection the engine opens on a product path — no product
engine connection loads or installs an extension implicitly, on first reference or otherwise.**
These settings bound *implicit* acquisition: an explicit `INSTALL`/`LOAD`, or a later
`SET …=true`, is outside their scope; the engine issues none, and no admitted predicate can
(Decision 3 — "`predicate` is a boolean expression, never a statement and never a `SELECT`").
The two product open sites are named above; connections opened under `#[cfg(test)]` are not
configured and are outside this property (`engine/EXTENSION-AUTOLOAD-PREREGISTRATION.md` §0
item 2).

## Note 2026-09-24 — the filter namespace widens by reference to ADR-023; dictionary-encoded columns are excluded by name

*Appended under the human's ruling of 2026-09-24 (`DECISIONS-PENDING.md`, "RULED 2026-09-24 — question round 17", item 3, its Item 2). The text above is unchanged, the Status line included.*

1. **The widening, stated rather than implicit.** Decision 5 removes from the namespace any column whose type is not admitted for filtering; the type set it refers to is ADR-023 §2's admitted-type list, which is decided by the one admission function (`engine::attributes::admit_attribute_type`, the reference `SKP-V0.md` §7.3 already names), less item 2 below. ADR-023 §2, as amended by the human on 2026-09-14, admits `Float32` as its own type, so **`Float32` columns are filterable**. Against the namespace as it stood before this note, `Float32` is the one type added. The authority for this widening is the ruling named above; the reference to ADR-023 §2 names the type list and does not change ADR-023's Status.
2. **Dictionary-encoded columns are excluded from the namespace by name.** ADR-023 §2 admits a dictionary-encoded column under its value type's rule; this namespace does not take that admission. A predicate that names such a column is refused with the existing `skp.filter_column_not_filterable` (fields `column`, `reason`; decision 8; `SKP-V0.md` §7.5), mapped from `FilterError::ColumnNotFilterable { column, reason }` by `kernel/src/skp.rs`'s `filter_error_of`, with a `reason` stating that the column is dictionary-encoded. No code is added; decision 8's eleven codes stand. The ruling's reason, in this note's words and not a quotation: an ordered comparison on such a column follows the dictionary's declared position (hypothesis H4 of B1's draft preregistration, `state/consults/2026-09-24-b1-engine-prereg-draft.md` — registered, not yet tested), so `<` and `>` would mean something no user expects of a string.
3. Both items are implemented by B1's engine half (PLAN node `b1-engine-kernel-half`), whose preregistration states them as ruled; until that piece lands, the namespace is as decision 5 reads without this note.

## Note 2026-09-29 — a column that is not addressable is excluded from the namespace by name

*Appended under the human's ruling of 2026-09-28 (`state/directives/2026-09-28-after-wave-s1-batch.md`). The text above is unchanged, the Status line included.*

1. Decision 5's namespace excludes any column that is not addressable (ADR-023, Amendment 2026-09-29, item 2), whatever its type. A predicate naming such a column is refused with the existing `skp.filter_column_not_filterable` (fields `column` and `reason`), with the `reason` stating the fact. A predicate naming the truncated prefix is refused `skp.filter_unknown_column`. No code is added, and decision 8's eleven codes stand.
2. Implemented by PLAN node `b1-close-nul-column-names`.

## Note 2026-09-30 — what bind admission admits and refuses (decision 6.3), and a twelfth refusal code (decision 8)

*Appended under the human's typed acceptance of 2026-09-30 (the 2026-09-29 sightings, Fable's B-1 point 6; Fable's O rulings of 2026-09-30). The text above is unchanged, the Status line and the earlier Notes included. Implementation: `engine/FILTER-BIND-COERCIONS-PREREGISTRATION.md`.*

1. **The refused class.** Decision 6.3's implicit coercion is refused when the predicate's binding needs:
   - a comparison of text with a non-text value;
   - a conversion to or from BOOLEAN;
   - a numeric literal beyond the declared bounds: more than 20 digits in its integer part, or a decimal scale above 18;
   - a conversion that can fail during the scan;
   - a conversion that changes a value read from the file before it is compared.
2. **The admitted class.** Every conversion not named here is refused:
   - identical types, and a NULL literal against anything;
   - integer against integer: a lossless widening;
   - an integer of at most 64 bits against a decimal literal within the bounds;
   - a double literal against an integer of at most 32 bits;
   - an integer of at most 16 bits against REAL, of at most 32 bits against DOUBLE, and REAL against DOUBLE;
   - a numeric literal against a REAL or DOUBLE value. The literal becomes its nearest value in that float type, and the value from the file is never changed. The comparison is made in the float type, so values at the boundary can compare equal: a stored REAL 16777216 equals the literal 16777217;
   - two numeric literals within the bounds.

   The same rules apply inside `+`, `-` and `*`, except that a decimal literal beside an integer or a decimal is refused, because that conversion can fail. `AND`, `OR` and `NOT` take BOOLEAN operands only.
3. **`/` is declared floating-point division.** It is admitted for any numeric operands. It divides in the float type the binder chooses: REAL when one operand is REAL and none is DOUBLE or a double literal, and DOUBLE otherwise. Its operands convert to that type, so an integer beyond 2^24 (REAL) or 2^53 (DOUBLE) rounds, and the result has that type. The float semantics belong to the operator. They are not an implicit coercion.
4. **The arithmetic set is unchanged.** The two named function sets (Consequences; What this ADR does not decide) stand. An integer overflow in `+`, `-`, `*` or unary `-` involves no conversion and is not decided here.
5. **Where it runs.** In stage 3, after the surrogate prepare and its BOOLEAN check. A predicate the binder refuses keeps `filter_rejected_by_binder`.
6. **Decision 8 gains a twelfth code:** `filter_type_not_admitted`, with fields `construct` (the operator), `operand_types` (the engine's type names) and `reason` (one of five fixed values). It is refused synchronously, before any lease or mint, and carries no value read from the file. Decision 8's exhaustive mapping applies to the twelve. The Note of 2026-09-24 spoke to its own item, and this Note does not change it.

## Note 2026-10-03 — a NULL-valued `+`, `-` or `*` beside a decimal literal (the Note 2026-09-30, item 2)

*Appended under the human's ruling of 2026-10-03 (question round 43, item 1). The text above is unchanged, the Status line and the earlier Notes included. Implementation: `engine/TYPE-WALK-NULL-LITERAL-ARITHMETIC-PREREGISTRATION.md`.*

1. A `+`, `-` or `*` whose operands are a NULL literal and a decimal literal within the bounds has a NULL value. Wherever it is compared, it counts as that decimal literal under the Note 2026-09-30, item 2, third, sixth and seventh bullets. So do its negation by unary `-`, and a `+`, `-` or `*` of a NULL literal with such a result.
2. It does not count as a NULL literal. Against text, against BOOLEAN, or against an integer the third bullet does not admit, it is refused as that decimal literal would be. Inside `+`, `-` and `*`, nothing changes.
3. No code, field or reason value changes. Decision 8's twelve codes stand.

## Note 2026-11-06

*Appended on the human's typed words (`state/directives/2026-11-06-8e-open-1-words-open-4-a-e2e-readme-c9-c14-c19-heading-open-6-a-filler-order-docs-02-adr-022-kl-178.md`; one clause as reworded in `state/directives/2026-11-06-8e-words-replaced-u1-h1-h2-class-8-m10-kl-c1-c3-draft-marks-u12-mark-n1-n3-slot-2-order-clippy-placed-288-clicked.md`); the note below is theirs, byte for byte. Nothing above this heading is changed.*

Note 2026-11-06 — `skp.filter_dialect_unsupported` is struck (SKP-V0's note of 2026-11-05; the piece skp-filter-dialect-unsupported-ruling): no host produced it, since a dialect other than the one literal fails at deserialization. Decision 8's list and the Notes' count of twelve read with that code removed, eleven, and Decision 8's exhaustive mapping stands over the eleven. Nothing else changes.

## Note 2026-11-23 — the filter namespace narrows by reference to ADR-023: `LargeUtf8` and `Utf8View` leave it

*Appended under the advisor's ruling ADV-2026-11-23-28, item 2, under the human's delegation of 2026-11-13, not the human's words. The text above is unchanged, the Status line and the earlier Notes included. Implementation: `governance/forms/engine/LARGE-UTF8-AND-UTF8-VIEW-ATTRIBUTE-COLUMNS-PREREGISTRATION.md`.*

1. **The narrowing, stated rather than implicit.** The Note 2026-09-24, item 1, takes the namespace's type set from ADR-023 §2's admitted-type list, as the one admission function decides it. ADR-023's Note 2026-11-23 records that the function now admits plain `Utf8` alone of §2's three text types. So `LargeUtf8` and `Utf8View` columns leave the namespace; against the namespace as it stood before this note, they are the two types removed.
2. A predicate that names such a column is refused with the existing `skp.filter_column_not_filterable` (fields `column`, `reason`), with the `reason` text the namespace already gives a type the function refuses. No code is added, and decision 8's eleven codes stand.
3. The Note 2026-09-24, item 2, is unchanged: dictionary-encoded columns stay excluded by name, whatever their value type.

## Note 2026-12-19 — a filter that names a float column holding NaN is decided row by row

*Appended under the advisor's ruling ADV-2026-12-19-38, with a clause of its item 1 and two sentences of its item 2 worded in ADV-2026-12-19-39 (items 2 and 1), under the human's delegation of 2026-11-13, not the human's words. The text above is unchanged, the Status line and the earlier Notes included. Implementation: `governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md`.*

1. **The scope and the rows.** A stream statement whose admitted filter names a `Float32` or `Float64` column that holds NaN in the open file runs with two of DuckDB's optimizers turned off, `filter_pushdown` and `statistics_propagation`, set before the statement and, after it, undone or the connection discarded, on the bundled DuckDB (libduckdb-sys 1.10505.0, v1.5.5). Its rows follow DuckDB's ordering, in which NaN is above every number and equal to NaN, not the IEEE rule. So a saved filter on such a column can return other rows than it did before this Note, from the same text. An upgrade of DuckDB reads the two names and `isnan` again.
2. **What is unchanged.** Decision 3: this is not a second dialect. What `duckdb-expr/0` means is not changed; DuckDB's own evaluation of it is made to hold where its shortcuts from a file's statistics contradicted it. Decisions 4 and 6: the predicate's text and the composed WHERE string are untouched, and admission is not touched. A statement whose named float columns all hold no NaN in the open file keeps its plan. Until it is known whether a column holds NaN, every stream that names it reads the column to find out: the first, any others started beside it, and any stream after a read that did not finish. The one case apart, which no test reaches, is a stream whose reset of the setting fails.
3. **The cost, and why.** Such a statement reads the whole file for each area; no `docs/08` claim is made for it. The arrow-rs writer's statistics leave NaN out of a row group's smallest and largest values; DuckDB's own `COPY` wrote neither for the float column. Before this Note, on a file whose statistics leave NaN out, the rows of a filter on such a column depended on those stored values and not on the text and the rows alone, so the Consequences' words "fully replayable from its own predicate text" did not hold for it. Evidence: `state/consults/2026-12-19-nan-disabled-optimizers-deciding-probe-tester-report.md` and `state/consults/2026-12-19-nan-containment-cost-run-tester-report.md`.

## Note 2026-12-20 — a statement with an area runs with `statistics_propagation` off

*Appended under the advisor's ruling ADV-2026-12-20-14, under the human's delegation of 2026-11-13, not the human's words. The text above is unchanged, the Status line and the earlier Notes included. Implementation: `governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md`.*

1. **What changes.** Every stream statement that carries an area runs with one of DuckDB's optimizers turned off, `statistics_propagation`, set before the statement and, after it, undone or the connection discarded, on the bundled DuckDB (libduckdb-sys 1.10505.0, v1.5.5). A statement that the Note 2026-12-19, item 1, puts under both names stays under both. The reason is the area, not the filter: with that optimizer on, a row whose stored bounding box holds NaN as its smallest x or smallest y was delivered only for an area that the stored box of every row in the file met, a NaN counting as no limit on its side, and was left out of every other; with it off, such a row is delivered for no area, on the files tested (KNOWN-LIMITATIONS item 90). An upgrade of DuckDB reads the name again.
2. **The Note 2026-12-19, item 2.** Its sentence "A statement whose named float columns all hold no NaN in the open file keeps its plan." holds from this Note on for a statement with no area. With an area such a statement runs as item 1 here says, whether it finds the column's fact or makes the check itself; where the setting made after that check fails, which no test reaches, it runs under both names. Decisions 3, 4 and 6 are unchanged, as that item has them.
3. **The cost.** A statement with an area that made no setting before now makes one more statement on its connection before its prepare, the setting, and one more after it where it ends without error, the undo. A timed run of the stream and of an export, on one file of 100,000 features and one area with a warm file cache, is recorded in `kernel/RESULTS.md` (item 90, R6); no `docs/08` claim is made for it.

## Note 2026-12-25 — the filter does not follow ADR-023's admission of dates

*Appended under the advisor's ruling ADV-2026-12-24-37, item 4, under the human's delegation of 2026-11-13, not the human's words (`state/directives/2026-12-24-advisor-ruling-adv-2026-12-24-37-dates-shown-step-1-the-one-ruling-after-both-form-gates.md`). The text above is unchanged, the Status line and the earlier Notes included. Implementation: `governance/forms/engine/DATES-SHOWN-STEP-1-FULL-PREREGISTRATION.md`.*

ADR-023 now admits `Date32` for display. The filter does not follow it: a `Date32` column is left out of the filter's columns by name, as a dictionary-encoded column is, and is refused with the code and the text it had before. No new code. This holds until a later note says otherwise. Item 1 of the Note of 2026-09-24 is read less `Date32`.

## Note 2026-12-26 — a filter takes a date column, beside a date written in one form

*Appended under the advisor's ruling ADV-2026-12-26-31, item 1, under the human's delegation of 2026-11-13, not the human's words (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-31-dates-filtered-step-2-the-one-ruling-after-both-build-gates.md`). The text above is unchanged, the Status line and the earlier Notes included. Implementation: `governance/forms/engine/DATES-FILTERED-STEP-2-FULL-PREREGISTRATION.md`.*

1. The construct list of decision 6 gains one form of cast, the one that docs/09's note of this date names. The two function sets stand. The refusal of every other function call and of every subquery holds of the tree that DuckDB's parser returns, not of the text: beside a written date the parser drops some parts, which docs/09 lists, and the walk does not see them. The depth ceiling does not see a dropped part either; the byte ceiling counts it, and a bind parameter in one is still refused. 2. `Date32` columns join the filter's namespace. The Note of 2026-12-25 above holds no longer, its last sentence on the Note of 2026-09-24 included. Of ADR-023's Note 2026-12-25, item 2, the part that keeps a date out of the filter holds no longer; its parts on Colour by and on export stand. Dictionary-encoded columns stay out, whatever their value type. 3. A written date may stand where a literal may, also as a member of an `IN` list, but not as a pattern of `LIKE` or `ILIKE`. 4. A date is compared with a date or with NULL and with nothing else; two date columns can therefore be compared. Arithmetic, division, `LIKE` and `ILIKE` over a date are refused. 5. No code, field or `reason` value is added, and the dialect string stays.
