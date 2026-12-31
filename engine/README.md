# `engine/` — the data-engine module

`docs/02`'s **data-engine** module. Its first cut was scoped to one operation:

> **open a GeoParquet → filter in SQL → stream GeoArrow record batches → cancel**

That operation now carries one of five GeoArrow encodings, selected at open (ADR-034, Accepted), and
a declared attribute projection on both the publish stream and the live projected stream (ADR-023
stays Proposed and binds nothing).

Scaffolded for the `docs/07` Prototype hero slice, per that document's method rule: vertical slices,
never every module built in parallel to 20 %.

## What it does

| | |
|---|---|
| **Reads** | GeoParquet (WKB geometry, GeoParquet 1.1 metadata) through **DuckDB** |
| **Filters** | SQL over the covering `bbox` columns — a linear scan. The fixed-grid index is built and tested but **deliberately not in the product planner**; see below |
| **Emits** | GeoArrow — one of five encodings fixed at open (polygon, multipolygon, point, linestring, multilinestring; ADR-034) — as Arrow IPC: `[id, geometry]`, plus a **declared attribute projection** on the publish stream and on the live projected stream |
| **Tags** | every batch envelope with frame, CRS, CRS source and axis order (ADR-010 rule 1) |
| **Cancels** | through DuckDB's own interrupt, not just a flag between batches |
| **Connects** | through a bounded per-dataset lease pool: configured once per connection, not once per query |

## The five things worth knowing before reading the code

**1. CRS is a type, and where it came from is recorded.** `docs/05` makes CRS part of the dataset's
type. An absent `crs` key is admitted as OGC:CRS84 only under GeoParquet's own published rule, in a
version whose text is pinned in this tree (1.0.0 and 1.1.0), and the admission is recorded as
`crs:format-default` (ADR-015 Amendment 1, items 3 and 4); the engine invents no default, because
supplying a CRS that neither the file nor its format ever stated is the silent conversion
`docs/01` principle 8 forbids. A caller may assert a CRS for a file that declares none; an assertion
over a file that *does* declare one is refused without comparing them, because deciding two
definitions agree is a definitional-equivalence judgement this slice cannot make (it performs no
transform and has no PROJ). The policy is **ADR-015** (Accepted, with its Amendment 1) and lives in
`src/crs.rs`.

**2. The envelope tag is unforgeable by construction.** `TaggedBatch` has one constructor, it takes a
`BatchEnvelope`, which takes a `DatasetCrs`, which has no public constructor at all. There is no path
from raw arrays to a serialized batch that skips the tag. Axis order is **read, never hardcoded** —
the declared order from the file's PROJJSON, the data's order from the format's own rule where it
states one and from the definition otherwise (ADR-015 Amendment 1, item 1). A hardcoded
`easting,northing` satisfies the letter of rule 1 and
records nothing (`docs/05` requires that the normalization performed is recorded; this slice performs
none and says so).

**3. Cancellation reaches DuckDB.** ADR-004 amendment 2 disqualified a transport because "a client
abort never reaches the producer". A flag polled between batches has the same defect in a smaller
place: a filter that scans for seconds before its first batch would keep scanning. `CancelToken`
holds the connection's interrupt handle.

> **Measured while building this, and it changes what callers must do:** DuckDB's interrupt acts on a
> query that is *already running*. An interrupt raised on an idle connection is **not latched** — the
> next query runs to completion. So the producer's `is_cancelled()` check before executing is not
> belt-and-braces; it is the only thing that stops a stream cancelled before it started. Pinned by
> `an_interrupt_on_an_idle_connection_is_not_latched`.

A narrower window than that check alone can close — between the check and the call it guards,
where DuckDB clears its own interrupt flag on execution's start — is closed by
`CancelToken::execute_guarded` and its re-interrupter (`engine/CANCEL-BEFORE-EXECUTE-PREREGISTRATION.md`).
The six other sites that bind a token to a connection — `cancellable` (the four open-path reads), the
identity scan, the index build's scan, the row-group metadata read and the two `layout.rs` statements —
run their statement through the same guard; no test observes that routing at the row-group metadata
read or at either `layout.rs` statement.

**4. DuckDB's own GeoParquet conversion is turned off, deliberately.** `SET
enable_geoparquet_conversion=false` on every connection. With it on, DuckDB interprets the file's
`geo` metadata and hands back a converted geometry type — a **second CRS policy** in the path, one
this engine did not write and whose conversions are invisible here. `docs/05` allows exactly one.

> It also avoids an upstream defect found here: with the conversion enabled, `read_parquet` on a
> GeoParquet file whose `geo` metadata has **no `crs` key** fails with an internal error
> (`TransactionContext::ActiveTransaction called without active transaction`) rather than a
> diagnosable one, on DuckDB v1.5.5. Files without a declared CRS are exactly the ones this engine
> has a policy for, so that path is not exotic.

**5. Nothing is repaired and nothing is guessed.** An unclosed ring, a Z/M geometry, an EWKB
SRID, a truncated WKB: each is a typed refusal. Consent-based geometry repair with a before/after
diff is the data doctor's job (`docs/05`), which is Alpha work.

## What it deliberately does not do

- **No transport.** Nothing here names a socket, a URL, a port or a frame; there is no dependency on
  `protocol/data-plane`. `tests/slice.rs` scans this crate's own source — recursively — to keep it
  that way, symmetric with `protocol/data-plane` scanning its own.
- **No reprojection**, no PROJ, no definitional-equivalence check. A viewport in another CRS is
  refused, not transformed — and per ADR-015 §7 the identifier check that does this is a **caller
  assertion about the query**, never a finding that two CRS definitions agree.
- **No spatial index in the product planner.** The fixed-grid index is built and tested, and
  `docs/07`'s gate on it is closed for this slice's shape only; see
  [why it is not in the default planner](#why-the-fixed-grid-index-is-not-in-the-default-planner)
  and [its own section](#spatial-index--keying-ceilings-and-what-it-is-not).
- **No provenance column.** ADR-013 is Accepted: its granularity was ruled per-feature at
  acceptance, and the column's shape is deferred (its Acceptance appendix, items 1 and 3). This
  module writes no provenance column. The tiers it builds are derived and never authoritative; no
  ADR-013 applicability to them is asserted here.
- **No registry, no lineage, no undo, no reproducibility grade.** The stream code in this module
  opens no file for writing; DuckDB's default spill of intermediates, such as a large sort's, is not
  configured off by the engine (`kernel/CANCELLATION-AND-TRACING.md` §7; `kernel/RESULTS.md`, the
  subsection on §5d being partially measurable).
  The tier builder (`lod::build_tiers`; no SKP command calls it today) writes a derived,
  non-authoritative tier cache: a directory per source content hash under `LOD_TIER_ROOT`, one
  GeoParquet file per derived tier, and `tiers.json`. Caching to disk was this module's own trigger
  for owing `docs/11`'s ResourceRef model and `kernel/`, and that trigger has come due for the cache.
  What is owed — whether a tier set carries a ResourceRef and an ADR-005 statement, and what the
  kernel side owes — is a named open item on the PLAN node `lod-tier-selection`, which the human
  rules before any product path calls `build_tiers`. It is not discharged here: this README assigns
  the cache no ResourceRef, grade or ADR-006 class.

## Declared ceilings (ADR-010 rule 6)

`MAX_BATCH_BYTES` 4 MiB · `TARGET_BATCH_BYTES` 1 MiB · `FIRST_TARGET_BATCH_BYTES` 64 KiB ·
`MIN_BATCH_BYTES` 32 KiB · `BATCH_GROWTH_FACTOR` 4 · `MAX_ROWS_PER_BATCH` 65 536 ·
`MAX_QUEUED_BATCHES` 2. Producer-resident payload is bounded by
`(MAX_QUEUED_BATCHES + 1) × MAX_BATCH_BYTES`, **plus DuckDB's own streaming buffer, which this
counter does not see and does not claim to**.

**The consequence of `MAX_BATCH_BYTES`, stated because a ceiling that surprises you is not
declared:** batches are cut **before** a feature is appended, not after, so an ordinary payload
cannot reach the ceiling no matter how full the current batch is when a large feature arrives. What
remains is the irreducible case — a **single feature** larger than 4 MiB (roughly 262 000 vertices)
cannot be split, and terminates the stream with `FeatureTooLarge`, **naming the feature's id** so it
can be found. Real cadastral parcels are nowhere near that; a dissolved country-level multipolygon
would be. Raising the ceiling, or splitting one feature's rings across batches, is a design decision
this slice does not make.

*(Cut-before-append replaced cut-after-append in review. With the old ordering a large feature
landing on an almost-full batch pushed the total past the ceiling and killed the stream — the batch
size was a function of its last feature, and `docs/08`'s Polygons class at 50–200 vertices per
feature could never produce the case.)*

## Why the fixed-grid index is **not** in the default planner

`Dataset::stream` and `stream_with_cancel` plan `ScanOnly` for every bbox query, even when an
admissible index is sitting in the process cache. The index is reachable only through
`Dataset::stream_indexed_experimental`, which is `#[doc(hidden)]` and which no product path calls.

**This is a measured decision, and the measurement is named.** `kernel/RESULTS.md`, second section,
"The finding this pass exists to report: the index made every filtered query slower" — same session,
same binary, same file, against an unindexed baseline re-measured beside it:

| Viewport | Time to first batch | Total |
|---|---|---|
| quarter extent | 140.2 → **190.1 ms** (35.6 % slower) | 197.7 → 240.5 ms (21.7 % slower) |
| 1/64 extent | 49.7 → **58.4 ms** (17.5 % slower) | 54.0 → 62.4 ms (15.5 % slower) |

**The mechanism, because a number without one is a tuning excuse.** Candidate-ID ranges add work
while DuckDB still scans the GeoParquet bbox columns. The index answers `covering-bbox-intersects`,
which is *exactly* the predicate the scan already computes, and the bbox comparison is deliberately
kept alongside the ranges so the result set stays provably identical — so the ranges cannot exclude
a single row the bbox test would have kept. They are pure added work per row on top of a scan that
still runs in full. **Until an index prunes actual IO, `ScanOnly` is the preferred product plan.**

**The regime that paragraph holds in — added by `kernel/RESULTS.md`'s seventh section, not withdrawn.**
"DuckDB still scans" was true of the fixture the second section measured, which had a **single row
group** and therefore nothing to prune. It is not true of a multi-row-group file: the seventh section
measured a quarter-extent query reading **51.8 %** of a 13-row-group file with no index in the path,
because DuckDB's own zone maps skip groups on the covering-bbox statistics. The conclusion is
unchanged and its reason is stronger — an index over the same statistics is redundant there, and the
row-group candidate in `src/rowgroup.rs` measured **exactly zero** bytes of additional IO exclusion in
four of four viewports. The `docs/07` open item therefore needs a second clause: an index must replace
IO **that the storage layer would not have skipped anyway**.

**Bounded a second time — added by `kernel/RESULTS.md`'s ninth section (2026-08-13), also not
withdrawn.** That section's own preregistered gate asked the remaining half of the `docs/07` open item
directly: not whether an index prunes IO (closed above — it does not, redundantly), but whether
*import-time physical row order itself* — a Hilbert-ordered rewrite, no index anywhere in the path —
makes DuckDB's own zone-map pruning materially more effective without a whole-file cost. **The gate
failed**, on a narrow whole-file-regression margin (a Hilbert-ordered file's own SNAPPY compression
runs about 0.5 % worse than the same rows in source order, 100.5443 % measured against a declared
100.5 % ceiling) even though its read-volume and total-time conditions both passed comfortably (a
Hilbert-ordered 5 GB file read 61.67 % of the raster control's bytes at a quarter-extent viewport,
p50 4.09 s vs 5.39 s, 49/49 pairwise faster). So **pruning is a layout property of the file's own
physical row order, not an index property** — DuckDB's zone maps already do it, for free, with no
index and no rewrite, on whatever order the file already has — and this cut's gate found no ordering
lever it tested that clears its own regression bar cleanly enough to change what ships. `ScanOnly`
remains the preferred product plan, now with the measured bracket attached: an unordered, ETL-shaped
source gets essentially no pruning at all (95–100 % of the file read at every non-whole viewport, both
classes measured), while a well-ordered one reads roughly 0.6× at the shape this cut treated as the
hero viewport — real and large in both directions, without either result moving the product plan.

**None of this says the index is wrong.** It is not:
`an_indexed_query_returns_exactly_what_the_scan_returns` holds, and the measured payload totals were
byte-identical at every point (25 281 rows / 44 018 088 B; 1 600 rows / 2 798 952 B). It says this
index does not pay for itself on this shape, and that time to *first batch* — the figure the
first-pixels budget depends on — is not what it improves.

**What is kept, and why it is kept rather than deleted.** The structure, the cache admission checks,
`IndexNarrowed`, `IndexTooFragmented` and every correctness test remain, reached through the
experimental seam. Deleting the only call site would have deleted the tests with it, and the
property those tests pin — that a derived structure returns exactly what the scan returns — is the
one that has to survive into whatever replaces this index.

**The seam cannot be entered by accident, and that is proved rather than asserted.**
`Dataset::admitted_index` counts its calls; `engine/tests/planner_seam.rs` builds an index, runs an
ordinary query, and asserts the counter did not move — deterministically, in its own test process,
never on a timing.

**An index that prunes IO is a separate design.** It gets its own architect-first decision and its
own preregistered pass, and its gate is written down before it is built: on one pinned binary in one
admissible session it must beat `ScanOnly` at quarter-extent time to first batch while returning
exactly the same rows and payload. Nothing here is evidence for or against it.

## Spatial index — keying, ceilings, and what it is not

`docs/07`'s open gate, closed for this slice's shape. An in-memory grid over the covering-bbox
columns, built by one cancellable scan. Reached only through the experimental seam above.

**Authority, because the obvious citation is the wrong one.** This is derived state, but *not* by
ADR-010 rule 5 — rule 5 binds "every **renderer** cache", and ADR-013 §7's test (delete this index
and rule 5 still says what it says) makes citing it here an enlargement of an Accepted rule by
analogy. What binds is **ADR-006** (an index build is a pure transformation: input snapshot +
parameters → derived output, no transaction boundary, no undo), **ADR-007** (it owns no mutation, so
it cannot gate one), `docs/02`/`docs/05`'s content-addressed DAG intermediates, and `docs/01`
principle 8 for staleness.

**The key is four things, and a mismatch on any one is a different derived object:**

| Component | Why it is in the key |
|---|---|
| **content hash** of the source | `docs/05`'s grid rule one level up — "a grid substituted under the same name is a different transformation". A filename is not an identity |
| **builder version** | Two indexes over the same bytes from different code are different objects |
| **answered predicate** — `covering-bbox-intersects` | So a bbox index can **never** be silently promoted to answer true geometry intersection, which would be a wrong-but-plausible result set |
| **build parameters** (grid resolution) | Two grids at different resolutions answer at different costs and are not interchangeable |

**path + mtime + size is a validity heuristic, never an identity**, and it **fails closed**: anything
it cannot confirm — an unreadable file, a filesystem with no mtime — discards the index rather than
serving it. Treating unknown as unchanged is the silent staleness principle 8 forbids.

**The index narrows; it never decides** — *when it is consulted at all, which on the product path it
is not.* Through the experimental seam, candidate ids are added *alongside* the bbox predicate, not
instead of it, so an indexed result set is provably identical to the unindexed one and a wrong index
costs time rather than correctness. `an_indexed_query_returns_exactly_what_the_scan_returns` pins
that. When candidates are too scattered to express as ranges the scan runs instead, and the stream
reports `IndexTooFragmented` rather than `ScanOnly` — "there was no index" and "the index could not
help" are different facts, and a timing that cannot tell them apart cannot be attributed.

**Every phase of a build is cancellable, at a declared cadence.** The DuckDB scan, bbox validation,
extent reduction and grid population each poll the token every `CANCEL_POLL_INTERVAL` items —
counted over **cell insertions** in the grid phase, because one feature may fill up to
`MAX_CELLS_PER_FEATURE` buckets and a per-feature poll would leave a window a thousand times longer
than the constant claims. In those phases the token flag is the only mechanism and that is correct:
DuckDB's interrupt handle is detached the moment the scan returns, because there is no query left to
interrupt. A cancelled build returns `Cancelled`, inserts nothing into the cache, releases its
connection lease and leaves the next operation healthy.

*(Closed in this cut. `kernel/RESULTS.md` reported it as a property of the code rather than a
timing: after the scan's last check, the extent pass and the grid loops contained no cancellation
point at all. At 100 000 features that window is a few milliseconds; at `MAX_INDEXED_FEATURES` it is
the same code with 200× the work.)*

**Phase attribution is a test and measurement seam**, not a public protocol: an
`IndexPhaseObserver` is notified as a build enters `ContentHash → DuckDbScan → ValidateBboxes →
ComputeExtent → PopulateGrid → Complete`, and the public `build_index` passes none. It exists
because a delay ladder cannot aim at a phase it cannot see — the previous pass fired all twelve of
its delays inside the 610 ms content hash and sampled the 30 ms scan zero times.

**Declared ceilings:** `MAX_INDEXED_FEATURES` 20 M · `GRID_AXIS_CELLS` 256 · `MAX_ID_RANGES` 4 096 ·
memory `features × 40 B` (id + bbox) **plus 4 B per grid-bucket entry**, with per-feature cell
coverage capped at `MAX_CELLS_PER_FEATURE` 1 024 so the buckets cannot grow without limit.
Reported per index by `build_index`.

*(Corrected in review: the first figure counted one grid slot per feature and ignored the buckets
entirely. A feature spanning the extent occupies up to 256×256 cells — one national boundary in a
parcel file does exactly that — so the bound understated real occupancy by orders of magnitude, and
the wrong figure had already been propagated into the composed process bound.)*

**Not persisted, deliberately.** Writing it to disk is the trigger `kernel/README.md` names for
`docs/11`'s ResourceRef model and ADR-005's grades; that is its own decision, not a side effect of a
latency fix.

**Build cost and query benefit are separate quantities** and `IndexReport` keeps them apart —
content-hash time, build time, rows scanned, features indexed. Nothing here nets them into "pays for
itself after N queries".

## DuckDB connections: one owner, bounded capacity, one query each

`kernel/RESULTS.md` decomposed the first-pixels budget and found **S2 — query start to OPEN — at
67.8–92.6 ms**, of which the producer's share was accepting the stream: SQL construction, **a new
in-memory DuckDB connection per stream**, and `SET enable_geoparquet_conversion=false`. Two thirds
of the whole 100 ms budget went before the query looked at a row. `src/pool.rs` keeps configured
connections instead of making one per query.

**Authority, and again the obvious citation is the wrong one.** A pool holds *execution resources*,
not derived results, so **ADR-010 rule 5 does not bind it** — ADR-013 §7's test applies exactly as
it does for the index: delete the pool and rule 5 says what it said. What binds is `docs/05` (DuckDB
is this module's), **ADR-007** (DuckDB owns no mutation, so a pooled connection cannot run, extend,
gate or delay a transaction), **ADR-006** (a stream is a pure transformation; a connection is the
resource it runs on), and **`docs/01` principle 7** (the lease lifecycle exists so cancellation
keeps reaching the *query*). ADR-010 rule 6 is cited only for the declared-ceiling discipline.

| | |
|---|---|
| **Owner** | the `Dataset`. Never a process-wide path-keyed cache — that would let a connection outlive the CRS (ADR-015) and identity (ADR-016) facts admitted beside it |
| **Capacity** | `MAX_STREAM_CONNECTIONS` 4 + `MAX_MAINTENANCE_CONNECTIONS` 1 + `MAX_ADMISSION_CONNECTIONS` 4 = `MAX_PHYSICAL_CONNECTIONS` **9 per dataset** (ADR-033; the admission class added 2026-09-14) |
| **Classes** | three bounded classes over one physical pool — streams, maintenance, and per-request admission work (ADR-033) — so four admitted streams can never make an index build impossible, a build can never take a stream's connection, and predicate admission never competes with either |
| **One query per connection** | a lease *moves* the connection out of the pool; no lock is held across a query |
| **Exhaustion** | a typed `ConnectionsExhausted` refusal. **Never a queue** |
| **Prepared at open** | `Dataset::open` runs on a lease and returns it, so a configured connection is ready before the first query — adding no connection and no new prelude work, only one drained verification statement |
| **Dataset drop** | closes its idle connections; a lease in flight keeps the pool alive until its query is over |

**The lifecycle, and where cancellation lives in it.** Lease → attach the connection's interrupt
handle to the stream's token → run → detach → decide the lease. **Cancellation belongs to the active
lease, never permanently to the connection or the dataset.**

**The producer thread decides its own lease's fate, and it is the only thing that can.**
`BatchStream`'s `Drop` cancels the token on *every* drop, including a stream that completed and was
then let go — so the token's flag, read from the consumer side, cannot tell "cancelled" from
"finished". The producer holds the `Result` and therefore knows. Any error, cancellation included,
**discards and replaces**: a cancelled query interrupted DuckDB on that connection, and this engine
**has not established** a post-interrupt health guarantee for DuckDB, so discard-and-replace is the
declared bounded behaviour rather than an optimisation. A completed query returns its connection
after a trivial **drained** statement — `probe_schema` abandons a result iterator, and
`read_geo_metadata`'s own comment records what that used to surface as two calls later; while a
connection died at the end of every open, that latent state died with it, and it no longer does.

**Consequence, stated because it bounds what any measurement may claim:** a cancelled stream
forfeits its connection, so the supersession pattern — a superseded query cancelled while its
replacement starts — degrades to the fresh-connection path. Any S2 improvement is a claim about
**completed** streams only.

**This is not an admission policy, and must not be read as one.** How many streams a consumer may
run concurrently is decided upstream, in the binding, before a request reaches this module; this is
a resource ceiling downstream of a decision already made. `try_acquire` semantics only — no queue,
no wait, no timeout, no fairness. **Provisional and reversible, not a decision** — the same standing
`protocol/data-plane/README.md` gives its own N+1 refusal, and nothing here may be cited as evidence
about how that question should be resolved.

**Where the two ceilings do not line up, stated rather than assumed away.** `MAX_STREAM_CONNECTIONS`
equals the concurrent-stream ceiling the shipped binding declares, so on the **natural-completion**
path `ConnectionsExhausted { class: "stream" }` cannot be reached in composition: the producer
resolves its lease before it drops the batch channel, so a consumer that has seen a stream end has
already seen its lease returned. **On the cancel path it can be reached.** The admission permit and
the lease are released by different, unsynchronized threads and the permit goes back first, so at
the ceiling a consumer that cancels and immediately re-requests — ordinary pan/zoom supersession —
can be admitted by the binding and refused here. That is a typed, visible refusal rather than a
wrong result, it is **new** with this module, and it is not closed by adding slack: N cancelled
streams can leave N leases in flight. Closing it means ordering the two releases, which is an
**admission** decision and belongs to the reserved ADR-014. Recorded as raw material for that, and
as evidence for nothing else.

**Connection identity and lease generation are instrument facts** on this crate's Rust API
(`BatchStream::connection_facts()`), never SKP fields and never on the wire — authority for that is
ADR-004 and `docs/10`, the semantic API surface, not ADR-010 rule 1. `physical_id` is a monotonic
per-dataset counter and never an address.

**What is outside the declared bound**, and larger than it was: DuckDB's own per-connection memory.
There may now be up to nine resident in-memory instances per dataset (`MAX_PHYSICAL_CONNECTIONS`,
ADR-033) rather than one per live stream. That remainder is not claimed to be inside any ceiling
here — see `kernel/README.md`.

## Progressive first-batch sizing

The first batch is cut at `FIRST_TARGET_BATCH_BYTES` and grows by `BATCH_GROWTH_FACTOR` per batch
until `TARGET_BATCH_BYTES`, so pixels can land sooner without leaving the steady state small.

- **The bound is structural, not tested.** `target_for` is `min(first × factor^n, TARGET)` with
  saturating arithmetic, and four `const` assertions make
  `MIN ≤ FIRST ≤ target_n ≤ TARGET < MAX` hold for **every** n. ADR-010 rule 6 asks a ceiling to
  stay a ceiling; a test would only cover the states someone thought of.
- **The floor is declared and justified.** Every batch is a complete self-contained Arrow IPC
  stream, because that is what puts the rule 1 tag on *every* batch — so the envelope repeats per
  batch, and below the floor a batch is mostly envelope. `MIN_BATCH_BYTES` is asserted to exceed a
  real one-feature batch rather than assumed to.
- **Declared once per stream, not per batch.** `BatchStream::size_policy()` reports the policy;
  `BatchInfo` carries `batch_index` and `target_bytes` as two integers. The batch **schema metadata
  is deliberately unchanged** — putting a varying value there would make the envelope
  batch-dependent and hollow out the assertion that every batch carries the same envelope. This is
  a `docs/01` principle 8 visibility obligation; ADR-010 rule 1 is about coordinate space and is
  not cited for it.
- **What it may not be claimed to do.** `docs/08`'s first-pixels budget is missed at 334 ms, and
  `kernel/RESULTS.md` attributes p50 109.7 ms to the producer *before any browser*. That figure is
  query start-up **plus** scan-until-full, and this policy attacks only the second. Until the two
  are decomposed, no claim about the budget follows from this change — if start-up alone is
  ≥ 100 ms, no batch size reaches it.

**Consequence for the credit window, stated because it is easy to miss.**
`protocol/data-plane`'s `MAX_INFLIGHT_BATCHES` counts *batches*, not bytes. Smaller early batches
mean the same window holds fewer bytes, so the composed per-stream bound in `kernel/README.md`
remains a valid **upper** bound but a looser one. Any previously measured "percentage of bound"
figure describes the pre-change shape and may not be carried across this change.

## The publish path: a declared projection, a declared order, fixed partition ceilings

`Dataset::stream_for_publish` is a **separate, named entry point**, not a flag on `stream`. A reader
of a call site sees which discipline is in force without knowing which way round a boolean goes, and
the viewport path cannot acquire an `ORDER BY` by accident.

**Attributes.** Until this cut the engine emitted exactly `[id, geometry]`. A categorical style needs
a column to match on and a hover panel needs something to show, so the batch schema widens by an
**explicit, caller-declared, ordered projection** — never "all attributes", for three separate
reasons: `docs/09` (an unbounded projection publishes unreviewed columns into a redistributable
artifact), determinism (the emitted schema would become a function of the file's column order), and
size. Admissible types are utf8 (plain `Utf8` alone: the product connection exports text only as `Utf8`,
so `LargeUtf8`, `Utf8View` and a dictionary over either are refused), boolean, the signed and unsigned
8/16/32/64-bit integers, float32, float64 and `Date32` (a date, emitted as `Date32` and shown as year, month and day, or for a day outside the years 1 to 9999 as a sentence with its number); everything else is a typed refusal, and **nothing is
cast, widened or stringified to make a column fit**. A dictionary-encoded column is admitted when
its value type is, and is emitted as that value type — never as its index, an ordinal, which ADR-016
§4 names explicitly, except that a dictionary over dates is refused although dates are admitted. Of a projection's columns, only publish preflight refuses `Float32`,
dictionaries and dates, as ADR-017 §4's restriction of the bundle format, not of what a live query may stream; the filter takes a date column, beside a date written as `DATE '2024-03-15'` (ADR-021's note of 2026-12-26), and leaves a dictionary out by name.

**Every published attribute is nullable**, whatever the source said. A source NULL is a value; a
schema that could not carry one would force a substitution. NULL travels: Arrow validity bit →
partition → viewer → the style's declared `on_null` branch. The identity column is the exception and
is not an attribute — `id` stays non-nullable, because a NULL identity is the wrong-but-plausible
feature ADR-010 rule 2 exists to prevent. The geometry column and the identity source column are both
refused as attributes.

**`attribute_columns` on the envelope is recorded on `docs/11` and `docs/01` principle 8's
authority — not ADR-010 rule 1's.** Rule 1's tag-on-envelope clause is about *coordinate space*, and
citing it for a projection would enlarge an Accepted, architect-blockable rule by analogy, which
ADR-016 §6 refuses to do for exactly this reason. `TaggedBatch` **checks** the attribute arrays
against the declared fields rather than trusting them, or the envelope's claim would be an assertion
about the payload instead of a check.

**Ordering, and a correction to the reasoning that produced it.** The publish path adds
`ORDER BY <source column> ASC`, because a bundle's byte-identical-rebuild guarantee cannot rest on
DuckDB's freedom to reach row groups in any order. The viewport path is untouched: its "no ORDER BY"
comment is a `docs/08` first-pixels argument, and publishing has no first-pixels budget.

The clause names the **source** column rather than the `id` alias — but *not* for the reason the
range predicates below give, and the difference is measured rather than assumed. Against a table
carrying both columns, projected as `"parcel_key" AS "id"`
(`duckdb_resolves_order_by_and_where_in_opposite_directions`):

| clause | a bare `"id"` binds to | |
|---|---|---|
| `ORDER BY "id"` | the **select alias** | so it happens to be right |
| `WHERE "id" >= …` | the **base column** | so it is wrong — the hazard already documented below |

So naming the source column here is **independence from which rule applies**, not a bug fix. It is
correct under either resolution and reads the same as the predicate twenty lines away. *(An earlier
version of this reasoning asserted the hazard carried across from `WHERE`; injecting `ORDER BY "id"`
into the product path did not fail the ordering test, which is how the asymmetry was found. The test
that claimed to catch it has been replaced by one that pins what DuckDB actually does.)*

**What ordering does not bound:** DuckDB sorts before the first row arrives, and that sort's memory
and its silence are DuckDB's own — outside `MAX_QUEUED_BATCHES` and outside every ceiling this module
declares, exactly as the streaming buffer already is. The caller reports progress across it.

**Declared publish ceilings (ADR-010 rule 6):** `PUBLISH_PARTITION_TARGET_BYTES` 1 MiB ·
`PUBLISH_PARTITION_ROWS` 8 192 · `MAX_PUBLISH_PARTITIONS` 100 000 · `MAX_PROJECTED_ATTRIBUTES` 32,
with compile-time assertions tying them to `MAX_BATCH_BYTES` and to the five-digit partition naming
width. A **partition is exactly one `TaggedBatch`** — re-batching in a publisher would produce bytes
that never passed through the single constructor, and the rule 1 envelope would then be on each
partition by care rather than by construction. The size ceiling is also what bounds cancellation:
**the uninterruptible window is one partition's encode and write.**

**`MAX_ATTRIBUTE_RETENTION_FACTOR` 2 — the live projected stream's own retention rule** (condition
(3); B1 §2.3, §7; X18/Amendment 5 row 5.3), narrowed to that one plan alone (route (a), Amendment 5
row 5.2 — every other plan, publish's included, keeps main's own slice unconditionally). Each
attribute column of a live-projected batch retains at most `MAX_ATTRIBUTE_RETENTION_FACTOR` × its
own slice memory, **plus 64 bytes × the number of buffers it holds, its validity buffer included**
(`arrow-buffer` 58.4.0's own `MutableBuffer` allocation-rounding multiple — without it a small run's
rounding-up alone can breach the plain factor even when nothing is over-retained). Producer-resident
payload for the live projected stream is then `(MAX_QUEUED_BATCHES + 1)` batches under that bound,
plus DuckDB's current chunk, uncounted, as today. A declared bound, not a measurement.

**Pinning.** `Dataset::pin_content` is an explicit, cancellable whole-file SHA-256. It is deliberately
not part of `open`: `kernel/RESULTS.md` measures the hash at ~603–610 ms on the 100 000-feature
fixture, and `docs/07` opens a 5 GB file whose cold-open cost that same file records as unmeasured,
so an unconditional hash at open would spend it on every viewport query's dataset to serve a check
only publishing needs. A pin is a statement about **bytes at a moment** and nothing more — it does
not establish immutability and it pins no *revision*, which is why a bundle built on one claims
ADR-005 **Snapshot** rather than Exact.

## Admission: what this module refuses to open

Admission happens at open, in front of an operator, under **ADR-015** and **ADR-016**, both
Accepted with their Amendments 1:

- **CRS** — the four-row table in ADR-015 §1–§6, as Amendment 1 narrows it. Opens: an absent `crs`
  key under a pinned version, as OGC:CRS84 with `crs:format-default`; a declared non-x-first CRS
  under a pinned version, with the WKB data order (`axis:format-override`) and its declared order
  retained. Refused: an explicit `null` (and a non-object value, read as null) or an absent key
  under an unpinned version, as `engine.crs_undeclared`, unless the caller asserts; a format default
  that the file's own bbox, covering statistics or sample contradicts, as
  `engine.format_default_contradicted`, which a caller assertion still opens; an assertion over a
  file that declares a CRS; and a caller-asserted non-x-first CRS, or a declared one under an
  unpinned version, as `engine.axis_order_unsupported`.
- **Identity** — a native `id` column or a declared mapping gives the identity ADR-016 §1–§7
  governs. A single-file source with neither opens on the session tier: the pair of
  dataset-session generation and `file_row_number`, generation-namespaced, never persisted, and
  claiming no stability (ADR-016 Amendment 1, item 1). Such a source with a column of its own named
  `file_row_number`, in any letter case, is refused by name instead, because that column takes the
  place of the row number. A declared mapping to a column the file
  lacks still refuses, and a directory source is refused by name before anything is read.

## Axis order: a conflict with `docs/05`, resolved rather than buried

`docs/05` requires ingestion to **normalize** axis order to the internal (E, N) convention and to
record the normalization performed. This engine performs no normalization: where a format rule
establishes the data's order it is recorded beside the declared one, and where none applies a
non-x-first source is **refused** (ADR-015 Amendment 1, items 1 and 2).

That is a real conflict between two constitution documents, and it resolves: `docs/README.md` is
**lower-number-wins**, so `docs/01` principle 8 (no silent conversion) governs and `docs/05`'s
normalization clause yields. Refusing is the **resolved** behaviour, not an unmet requirement — an
unimplemented normalization could silently mislabel coordinates, and refusing cannot. Recorded in
ADR-015 §5 (Accepted), whose OPEN block is only about whether normalizing *later* should replace
refusing and is unanswered (Amendment 1, item 7).

## Declared recovery policy (ADR-010 rule 7)

**`none` — fail visibly and terminate the stream with a typed, surfaced error.** No retry, no
reconnect, no partial result presented as complete. No watchdog, because there is nothing to restart.

## Running

```bash
cargo test -p spatial-engine

# a fixture to point the slice host at (test support; the file is never committed)
cargo run -p spatial-engine --features fixture --example make-fixture -- \
    --out target/fixtures/probe.parquet --features 40000
```

The fixture generator is behind the `fixture` feature: `docs/02` does not scope a synthetic generator
to this module, and `protocol/transport-bakeoff/src/producer.rs` draws the same line from the other
side. Its polygons are irregular — vertex counts vary per feature (12–48 at the default spec) and
some carry interior rings — because a fixed-width payload is what the transport work has already been
measured on, and it is not what a cadastral layer looks like.

**The fixture's PROJJSON is a fixture.** Transcribed from EPSG:2056's published definition; nothing
in this crate interprets its conversion parameters, and no test treats it as a CRS oracle
(`docs/08`, test-oracle separation).

## Scope of anything measured through this module

Windows 10 Pro 22H2 / bundled DuckDB v1.5.5. Figures recorded before
admitted-integer-overflow-silent-wraparound merged were taken on the DuckDB that MSVC's cl.exe
compiled; from that merge the Windows build compiles it with clang-cl (`.cargo/config.toml`), and no
figure on record has been re-taken on that build. Nothing here says anything about macOS or Linux —
the same limit `docs/07` places on ADR-003.

## Owner's index (data-path lead; a current-state summary, edited in place)

*Pointers only: nothing here restates a schema, an ADR or a limitation. Updated in the PR of every piece that changes what a pointer points to. At most 60 lines.*

- **Last verified at:** 32c3e807 (every pointer checked at that commit); the Open and admission row's `name_in_file` accessor and its pinned test, at 9f8549bf3; the test-support row, whose `spatial_engine::fixture` gains `write_zone_texts`, at 979a7d5d; the covering-case pin, the preregistration and item 53 below, at 741d5b3e; the O1 preregistration and its pinned test, at 5d9a7eb3; the Viewport stream row's fetch-site overflow test, at e967da33; the Cancellation row's three execute-window tests, at 2ccac3d1; the preregistration list's two governance paths, at 7b311b11; the Producer trace row's `classify_stamps_producer_cancelled_when_it_returns_cancelled` pointer, at c63e5daf; the preregistration list's literal-only float-integer arithmetic path, at f2955007; the Open and admission row's single-file bracket-name test and the preregistration list's path for its form, at e05a8b90; the Viewport stream row's narrow-integer-id stream test and the preregistration list's path for its form, at b52522c3; the preregistration list's path for the per-run tier folder form, at 36c12ff2; the Cancellation row's two stamp-order pinning tests and the preregistration list's path for the cancel request's stamp-order form, at b33e496d; the Attributes paragraph's admitted text type and the preregistration list's path for the LargeUtf8 and Utf8View form, at cea0ef8c; the Cancellation row's first-interrupt test, at bff2da4b; the Open and admission row's null-by-name test and the preregistration list's path for its form, at 08459400; the Open and admission row's repeated-member check and its two tests, at 43d732556; the Open and admission row's `other_geo_keys` accessor and its pinned test, at d40b943f3; the Filter admission row's test on a condition in the file's own spelling, at 48bd432e2; the Typed refusals row's refusal that tells of another `geo` key and its two pinned tests, at 72d72afc0
- **Interfaces this module owns:**
  - Open and admission → `spatial_engine::Dataset::open_cancellable`, `spatial_engine::crs`, `spatial_engine::crs_catalog` (`engine/src/crs-catalog.json`), `spatial_engine::identity`, `spatial_engine::AdmissionRecord`, `spatial_engine::GeometryEncoding`, `spatial_engine::Dataset::geometry_encoding`, `spatial_engine::Dataset::declared_geometry_types`, `spatial_engine::Dataset::covering`, `spatial_engine::Dataset::other_geo_keys` (the record of the file's other `geo` keys beside the first), `spatial_engine::Dataset::name_in_file` (the file's own name for a column the app reads under another, paired by position at the open); on the wire through `protocol/skp/SKP-V0.md` §1 (`open_dataset`, `describe`) · pinned by `engine/tests/covering_case_collision.rs::a_covering_whose_name_matches_two_of_the_files_names_by_case_refuses_the_open_by_name`, `engine/tests/slice.rs::an_assertion_over_a_file_that_declares_a_crs_is_refused`, `engine/tests/identity.rs::a_duplicate_id_column_is_refused_rather_than_admitted_as_identity`, `engine/tests/admission_format_semantics.rs::f1_an_absent_crs_key_admits_under_the_formats_own_rule_with_that_provenance`, `engine/tests/geometry_admission.rs::a_declared_set_selects_the_encoding_or_is_refused_at_open`, `engine/tests/geometry_admission.rs::a_declared_point_set_selects_the_point_encoding_and_other_sets_are_refused`, `engine/tests/geometry_admission.rs::a_declared_line_set_selects_the_line_encoding_and_other_sets_are_refused`, `engine/tests/covering_names_missing_column.rs::a_covering_naming_a_column_the_file_lacks_is_unusable_and_a_bbox_query_refuses_before_any_lease`, `engine/tests/single_file_bracket_name.rs::an_existing_single_file_whose_name_holds_a_bracket_or_a_brace_opens_and_streams_only_its_own_rows`, `engine/tests/identity_null_refusal.rs::a_single_null_in_an_otherwise_unique_integer_id_is_refused_by_name_as_a_null`, `engine/tests/own_row_number_column.rs::a_file_with_its_own_row_number_column_and_no_id_is_refused_on_the_session_tier`, `engine/tests/name_in_file.rs::each_column_not_shown_under_its_own_name_carries_the_files_name`; a `geo` member the open reads, given twice with values that differ, is refused by `spatial_engine::geoparquet::GeoMeta::parse` through its private `check_repeated_members` (KNOWN-LIMITATIONS 108) · pinned by `engine/tests/geo_metadata_declared_twice.rs::each_member_the_engine_reads_repeated_with_other_values_is_refused_by_its_path`, `kernel/tests/geo_metadata_declared_twice_skp.rs::a_repeated_geo_member_is_refused_on_the_wire_as_geo_metadata`, `engine/tests/two_geo_keys_that_differ.rs::each_fact_that_differs_is_named_alone`
  - Viewport stream, envelope, batch sizing → `spatial_engine::Dataset::stream_with_cancel`, `spatial_engine::BatchStream`, `spatial_engine::TaggedBatch`, `spatial_engine::BatchEnvelope`, `spatial_engine::BatchSizePolicy` · pinned by `engine/tests/slice.rs::every_batch_carries_the_envelope_not_just_the_first`, `engine/tests/slice.rs::a_viewport_in_another_crs_is_refused_because_nothing_here_reprojects`, `engine/tests/batch_sizing.rs::the_policy_stays_inside_its_ceiling_in_every_state_it_can_reach`, `engine/tests/multipolygon_stream.rs::f1_and_f2_stream_one_row_per_feature_with_bit_identical_parts`, `engine/tests/polygon_wire_golden.rs::the_polygon_only_wire_matches_the_golden_file`, `engine/tests/point_stream.rs::p1_streams_one_row_per_feature_with_bit_identical_coordinates`, `engine/tests/line_stream.rs::l1_and_ml1_stream_one_row_per_feature_with_bit_identical_positions_and_parts`, `engine/tests/admitted_integer_overflow.rs::an_admitted_bigint_product_that_overflows_ends_the_stream_in_the_fixed_detail`, `engine/tests/stream_fetch_overflow.rs::an_admitted_integer_overflow_first_raised_during_a_fetch_ends_the_stream_with_the_fixed_detail`, `engine/tests/narrow_integer_id_stream.rs::a_narrow_integer_identity_column_streams_every_row_with_its_source_value_widened_to_u64`
  - Live projected stream → `spatial_engine::Dataset::admit_projection`, `spatial_engine::Dataset::stream_projected_with_cancel`, `spatial_engine::AdmittedProjection`, `spatial_engine::ProjectionError`; on the wire through SKP-V0 §9 · pinned by `engine/tests/live_projection.rs::a_live_projected_stream_emits_id_geometry_then_the_declared_columns`
  - Unplaced rows of a file, one statement, counted → `spatial_engine::Dataset::stream_unplaced_rows_with_cancel`, `spatial_engine::StreamStats::unplaced_rows_outcome`, `spatial_engine::UnplacedRowsOutcome`, `spatial_engine::UNPLACED_ROWS_ROW_LIMIT` (ADR-038) · pinned by `engine/tests/unplaced_rows_statement.rs::the_unplaced_rows_statement_returns_every_first_kind_row_and_no_other`, `engine/src/stream.rs::filter_composition::the_unplaced_rows_statement_is_the_measured_text`
  - Filter admission → `spatial_engine::AdmittedPredicate::admit`, `AdmittedPredicate::referenced_columns` (its columns, once each, in order of first appearance), `spatial_engine::FilterError`, `spatial_engine::PredicateAdmitError`, `spatial_engine::TypeRefusalReason`; on the wire through SKP-V0 §7 · pinned by `engine/tests/predicate_admission.rs::the_adversarial_corpus_each_row_refused_with_its_specific_code`, `engine/tests/filter_type_admission.rs::each_corpus_row_is_admitted_or_refused_with_its_code_reason_and_operand_types`, `kernel/tests/skp_admission_remediation.rs::a_declared_identity_beside_the_files_own_id_refuses_a_filter_naming_id_as_ambiguous`, `engine/tests/predicate_referenced_columns.rs::an_admitted_predicate_reports_each_referenced_column_once_in_order_of_first_appearance`, `engine/tests/name_in_file.rs::a_condition_in_the_files_own_spelling_is_refused_with_the_shown_name` (a condition by the file's own name for a column read under another is refused with the name it is read under, where no column is shown under that name)
  - Publish stream and content pin → `spatial_engine::Dataset::stream_for_publish`, `spatial_engine::Dataset::pin_content`, `spatial_engine::ContentPin` · pinned by `engine/tests/publish_stream.rs::a_publish_partition_is_one_batch_and_its_boundaries_are_reproducible`, `engine/src/stream.rs::tests::a_publish_stream_keeps_its_attribute_runs_uncompacted_through_flush`, `engine/src/pin.rs::tests::a_pin_verifies_against_unchanged_bytes_and_refuses_changed_ones`
  - Cancellation → `spatial_engine::CancelToken` · pinned by `engine/src/cancel.rs::tests::an_interrupt_on_an_idle_connection_is_not_latched`, `engine/tests/cancel_execute_window.rs::a_cancel_inside_the_producers_execute_window_ends_the_stream_cancelled`, `engine/src/dataset.rs::tests::a_cancellable_open_read_runs_inside_the_execute_window`, `engine/src/dataset.rs::tests::a_cancel_inside_the_identity_scans_execute_window_ends_the_admission_cancelled`, `engine/src/index.rs::tests::a_cancel_inside_the_index_scans_execute_window_ends_the_build_cancelled`, `engine/src/cancel.rs::tests::the_request_is_stamped_before_the_flag_is_published`, `engine/tests/cancel_request_stamp.rs::an_observer_spinning_on_the_flag_never_stamps_before_the_request`, `engine/src/cancel.rs::tests::a_cancel_outside_the_execute_window_is_reached_by_the_first_interrupt_alone`
  - Connection pool and lease classes → `spatial_engine::ConnectionPool`, `spatial_engine::PoolConfig`, `spatial_engine::LeaseClass` · pinned by `engine/tests/connection_reuse.rs::capacity_exhaustion_is_a_typed_refusal_rather_than_a_queue`, `engine/tests/predicate_admission.rs::a_residual_admission_lease_exhaustion_surfaces_as_connections_exhausted_never_rejected_by_binder`
  - Source descriptor, pre-check and post-check → `spatial_engine::SourceDescriptor`, `spatial_engine::descriptor::SourceObservation`, `spatial_engine::Dataset::check_source_unchanged`, `spatial_engine::StreamStats` · pinned by `engine/tests/source_observation.rs::a_recorded_observation_differs_from_a_rewritten_file_by_the_descriptors_own_rule`, `engine/tests/session_identity.rs::the_pre_check_refuses_by_name_when_the_source_is_replaced_under_an_open_dataset`, `engine/tests/session_identity.rs::a_clean_stream_whose_source_changed_terminates_as_source_changed`
  - Source-change watcher adapter → `spatial_engine::watch` (`SourceWatchArm`, `ArmedWatch`, `ArmOutcome`, `PlatformWatch`, `WatchSignal`, `WatchSink`) · pinned by `engine/tests/source_watch_adapter.rs::a_temp_write_renamed_over_the_source_signals_change`, `engine/tests/source_watch_adapter.rs::a_forced_overflow_signals_coverage_lost`
  - Typed refusals → `spatial_engine::EngineError`, given wire codes by `spatial_kernel::skp::error_of` (SKP-V0 §5) · pinned by `kernel/tests/typed_terminal_codes.rs::the_prefix_is_the_convention_for_every_engine_refusal_not_a_special_case`, `engine/src/error.rs::tests::the_crs_undeclared_message_is_the_human_wording_byte_for_byte`, `kernel/tests/own_row_number_column_skp.rs::the_row_number_refusal_reaches_the_wire_as_the_fixture_and_a_declared_column_opens`; the refusal that the file declares no CRS (`engine.crs_undeclared`, `engine.format_default_contradicted`) says in its `detail` where another `geo` key gives a CRS as an object for the geometry column it names, or cannot be used, by the private `tell_of_other_geo_keys` of `engine/src/dataset.rs` · pinned by `engine/tests/a_refusal_tells_of_the_second_geo_key.rs::a_null_crs_beside_a_key_that_gives_one_says_so_in_the_refusal`, `kernel/tests/two_geo_keys_skp.rs::the_refusal_that_tells_of_another_key_reaches_the_wire_with_no_new_field`
  - Experimental seams → `spatial_engine::Dataset::build_index`, `spatial_engine::Dataset::stream_indexed_experimental`, `spatial_engine::rowgroup` · pinned by `engine/tests/planner_seam.rs::the_product_planner_never_reaches_the_index_seam`, `engine/tests/row_group_seam.rs::the_product_planner_never_reaches_the_row_group_seam`, `engine/tests/spatial_index.rs::an_indexed_query_returns_exactly_what_the_scan_returns`
  - LOD tier builder → `spatial_engine::lod::build_tiers` · pinned by `engine/tests/lod_tier_preflight.rs::the_preflight_refuses_before_the_first_tier_is_written`, `engine/tests/lod_tier_cancellation.rs::cancel_observed_within_the_declared_ceiling`, `engine/tests/lod_tier_builder.rs::build_tiers_refuses_a_multipolygon_feature_by_name_and_writes_no_tier`, `engine/tests/lod_tier_builder.rs::build_tiers_refuses_a_point_feature_by_name_and_writes_no_tier`, `engine/tests/lod_tier_builder.rs::build_tiers_refuses_a_linestring_feature_by_name_and_writes_no_tier`
  - Producer trace, instrument surface never on the wire → ADR-004 Amendment 4; `spatial_engine::trace` (`start`, `TraceGuard`, `TraceKey`, `mark`, `is_enabled`); its one-traced-stream limit at `CURRENT` (`engine/src/trace.rs`) and `kernel/CANCELLATION-AND-TRACING.md` §7; `spatial_engine::trace::PRODUCER_CANCELLED`, ADR-018's producer-side `cancel_observed` · pinned by `engine/src/trace.rs::tests::a_disabled_mark_records_nothing_and_a_started_trace_records_in_order`, `engine/src/trace.rs::tests::a_second_trace_is_refused_rather_than_replacing_the_first`, `engine/src/stream.rs::tests::flush_cancel_exit_stamps_producer_cancelled_and_sends_nothing`, `engine/src/stream.rs::tests::the_pre_prepare_cancel_exit_stamps_producer_cancelled`, `engine/src/stream.rs::tests::classify_stamps_producer_cancelled_when_it_returns_cancelled`
  - No transport in this module → pinned by `engine/tests/slice.rs::h6_the_engine_module_names_no_transport`, `kernel/tests/end_to_end.rs::the_engine_does_not_depend_on_the_data_plane_or_the_other_way_round`
  - Test support behind the `fixture` feature → `spatial_engine::fixture`, `spatial_engine::layout`, `engine/examples/make-fixture.rs`
- **Consumed from other modules:** none (`engine/Cargo.toml` declares no path dependency on another module)
- **Governed by:**
  - accepted ADRs: ADR-004, ADR-005, ADR-006, ADR-007, ADR-010, ADR-013, ADR-015, ADR-016, ADR-017, ADR-018, ADR-021, ADR-026, ADR-032, ADR-033, ADR-034, ADR-035, ADR-038
  - preregistrations in this module: `engine/ADMISSION-PREREGISTRATION.md`, `engine/ADMITTED-INTEGER-OVERFLOW-SILENT-WRAPAROUND-PREREGISTRATION.md`, `engine/B1-FOLLOWUPS-PREREGISTRATION.md`, `engine/B1-PROJECTION-PREREGISTRATION.md`, `engine/CANCEL-BEFORE-EXECUTE-PREREGISTRATION.md`, `governance/forms/engine/CANCEL-REQUESTED-STAMP-ORDER-PREREGISTRATION.md`, `engine/CLAUSE-COMPOSITION-PROPERTIES-PREREGISTRATION.md`, `engine/CONNECTION-REUSE-RECYCLED-INTERRUPT-FLAKE-FULL-PREREGISTRATION.md`, `engine/CORPUS-REPRODUCIBILITY-PREREGISTRATION.md`, `engine/COVERING-CASE-COLLISION-BINDS-OTHER-COLUMN-FULL-PREREGISTRATION.md`, `engine/COVERING-NAMES-MISSING-COLUMN-PREREGISTRATION.md`, `engine/CRS-UNDECLARED-MESSAGE-WORDING-PREREGISTRATION.md`, `governance/forms/engine/ENGINE-CANCEL-BEFORE-EXECUTE-SIBLINGS-PREREGISTRATION.md`, `engine/EXTENSION-AUTOLOAD-PREREGISTRATION.md`, `engine/FILTER-BIND-COERCIONS-PREREGISTRATION.md`, `engine/GEOMETRY-LINES-PREREGISTRATION.md`, `engine/GEOMETRY-POINTS-PREREGISTRATION.md`, `governance/forms/engine/IDENTITY-SCAN-REFUSES-A-NULL-BY-NAME-PREREGISTRATION.md`, `governance/forms/engine/LARGE-UTF8-AND-UTF8-VIEW-ATTRIBUTE-COLUMNS-PREREGISTRATION.md`, `governance/forms/engine/LITERAL-ONLY-FLOAT-INTEGER-ARITHMETIC-REFUSED-PREREGISTRATION.md`, `engine/LOD-PREREGISTRATION.md`, `engine/LOD-RELEASE-GUARD-PREREGISTRATION.md`, `governance/forms/engine/LOD-TIER-TESTS-OWN-TIER-FOLDER-PREREGISTRATION.md`, `engine/MULTIPOLYGON-MP1-PREREGISTRATION.md`, `governance/forms/engine/NARROW-INTEGER-ID-UNSTREAMABLE-PREREGISTRATION.md`, `governance/forms/engine/SINGLE-FILE-BRACKET-NAME-REFUSED-AS-PARTITIONED-PREREGISTRATION.md`, `engine/SOURCE-WATCHER-PREREGISTRATION.md` (§2a), `governance/forms/engine/STREAM-CANCEL-RETURNS-LEFT-UNMARKED-PREREGISTRATION.md`, `engine/STREAM-FLUSH-CANCEL-EXIT-PREREGISTRATION.md`, `engine/SUITES-BEYOND-WINDOWS-PREREGISTRATION.md`, `engine/TESTS-CONFIGURED-CONNECTIONS-PREREGISTRATION.md`, `engine/TYPE-WALK-NULL-LITERAL-ARITHMETIC-PREREGISTRATION.md`, `engine/WATCHER-FIRST-READ-PREREGISTRATION.md`, `governance/forms/engine/WHAT-THE-GEO-METADATA-DECLARES-A-REPEATED-MEMBER-IS-REFUSED-FULL-PREREGISTRATION.md`, `governance/forms/engine/COVERING-UNPLACED-ROWS-STATEMENT-AND-COUNT-FULL-PREREGISTRATION.md`
  - measurement passes over this module's code: `kernel/PROBE-PREREGISTRATION.md`, `kernel/IMPORT-LAYOUT-PREREGISTRATION.md`, `kernel/SCALE-PASS-PREREGISTRATION.md`
  - engine halves of pieces filed elsewhere: `kernel/SKP-DRAINED-STREAM-HELPER-POST-CHECK-RACE-PREREGISTRATION.md` (§2, Part B), `kernel/FILTER-IDENTITY-ALIAS-AMBIGUOUS-THROUGH-SKP-PREREGISTRATION.md`, `kernel/MODULE-DOCS-STALE-STATEMENTS-PREREGISTRATION.md`
- **Proposed ADRs, binding nothing:** ADR-023, ADR-036
- **Declared limits:** KNOWN-LIMITATIONS 2, 3, 9, 11, 19, 20, 22, 23, 24, 25, 26, 27, 31, 33, 53, 108
- **Ceilings:**
  - `MAX_BATCH_BYTES`, `TARGET_BATCH_BYTES`, `FIRST_TARGET_BATCH_BYTES`, `MIN_BATCH_BYTES`, `BATCH_GROWTH_FACTOR`, `MAX_ROWS_PER_BATCH`, `MAX_QUEUED_BATCHES`, `MAX_ATTRIBUTE_RETENTION_FACTOR`, `PUBLISH_PARTITION_TARGET_BYTES`, `PUBLISH_PARTITION_ROWS`, `MAX_PUBLISH_PARTITIONS` (`engine/src/stream.rs`)
  - `MAX_STREAM_CONNECTIONS`, `MAX_MAINTENANCE_CONNECTIONS`, `MAX_ADMISSION_CONNECTIONS`, `MAX_PHYSICAL_CONNECTIONS` (`engine/src/pool.rs`)
  - `MAX_PREDICATE_BYTES`, `MAX_PREDICATE_DEPTH` (`engine/src/predicate.rs`) · `MAX_PROJECTED_ATTRIBUTES` (`engine/src/attributes.rs`) · `MAX_CRS_DEFINITION_BYTES` (`engine/src/crs.rs`) · `FOOTER_DESCRIPTOR_MAX_BYTES` (`engine/src/descriptor.rs`) · `SANITY_SAMPLE_MAX_ROWS`, `MAX_UNIT_NAME_BYTES` (`engine/src/geoparquet.rs`)
  - `MAX_INDEXED_FEATURES`, `GRID_AXIS_CELLS`, `MAX_CELLS_PER_FEATURE`, `MAX_ID_RANGES` (`engine/src/index.rs`) · `MAX_INDEXED_ROW_GROUPS`, `MAX_ROW_GROUP_RANGES` (`engine/src/rowgroup.rs`)
  - `LOD_TIER_MAX_RELATIVE_BYTES`, `LOD_TIER_SET_HARD_BOUND_RELATIVE_BYTES`, `LOD_CANCEL_OBSERVED_CEILING_MS` (`engine/src/lod.rs`) · `WATCH_BUFFER_BYTES` (`engine/src/watch.rs`) · `TRACE_BUFFER_RECORDS` (`engine/src/trace.rs`)
