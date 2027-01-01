# ADR-028 — Viewport-bounded residency and the over-budget render contract

Status: **Accepted, 2026-09-02** — the gate-8 rider's own two conditions (Part K's felt verdict;
the deferred 5 GB trace) are both in and neither contradicts the accept-class reading; see this
file's own "Acceptance discharged" section, appended below, for the full record. Not
architect-blockable (unchanged by this acceptance — not raised as a question at acceptance time).
Related: ADR-010 (rules 1, 3, 5, 6 — the invariants this must satisfy, not replace),
ADR-011 (the unmeasured tiled direction this works toward; not presumed),
ADR-016 (stable identity, which cross-tile de-duplication depends on),
ADR-019/ADR-014 (stream admission and concurrency, which fan-out pressures),
ADR-027 (console display of a per-pan command fan-out).

## Context
- The shell's MAX_RESIDENT_VERTICES = 2,000,000 refusal is a declared ceiling
  (frontends/shell/src/canvas/limits.ts), honest interim per ADR-011 gate 8.
- Part H at 5 GB (2026-08-30, operator observations, not measurements): ~19k of
  3,300,000 features resident; every pan/zoom refills from empty; Zoom-to-layer fits the
  visited-viewport union, not the dataset extent.
- At fit-to-extent the viewport IS the dataset, so viewport scoping alone cannot retire
  the refusal; and at that zoom features are sub-pixel, so hover has no honest answer
  (PR #15 disclosure 4).
- kernel/RESULTS.md fifth section finding 4: smaller viewports cost more to first batch.

## Decision
DELIBERATELY OPEN pending the preregistered measurement
(frontends/shell/RESIDENCY-PREREGISTRATION.md). Candidate, to be accepted or rejected on
that evidence:
1. Residency is bounded by viewport and a declared vertex budget, held as a tile-keyed
   cache over a fixed, declared grid; a single render origin is retained (ADR-010 rule 3
   untouched; ADR-011's per-tile origins are NOT adopted here).
2. Over-budget is a declared, labelled partial view with distance-ordered eviction — not
   an error and not a cancelled stream. The persistent rendered/total status is retained.
3. Cross-tile de-duplication by stable feature id is required; a boundary-spanning
   feature returned by two tile queries resolves to exactly one resident feature.
4. Picking below a declared pixel-size threshold refuses by name rather than returning a
   plausible-but-arbitrary feature (ADR-010 rule 6 discipline).
5. Completeness at overview scales is NOT delivered by this decision; LOD/aggregation is
   separate and owes its own preregistered gate.

## Consequences
- If accepted: retires the ceiling-refusal interim for the hero path in the restated
  form; ADR-011 gate 8 gains its written answer (the human rules on the gate, not this ADR);
  gates 1–7 of ADR-011 remain entirely open.
- If rejected: the declared-ceiling refusal with its persistent status remains the shell's
  contract, per ADR-011 gate 8's own text, and LOD becomes the only remaining lever.
- docs/08: no row is added by this ADR. Rows land with measurements, human-sight-approved.
- docs/07 line 22 reopen condition (2) is NOT triggered by this ADR — that condition needs
  ADR-011 accepted in a form removing whole-extent reads from the hot path, and a fresh
  preregistered gate either way.

## Resolved inputs (2026-08-30)

The human resolved three of this cut's outstanding decisions (`NEXT-CUT.md` 24(a)–(c)) on
2026-08-30. They do not change the Decision above — the candidate stays deliberately open,
pending the preregistered measurement — but they are now inputs the candidate assumes
rather than open questions the candidate would otherwise still be carrying:

- **24(a)** confirms Decision item 2's shape as the only one considered: over-budget
  renders as a **declared partial view**, never an error-shaped refusal and never a
  cancelled stream, with the **persistent rendered/total status indicator retained** — the
  indicator's presence is settled; only its wording (24(b)) was still open.
- **24(b)** approves that the status indicator's *meaning* changes (from "the whole
  dataset, capped" to "this tile-bounded view, capped") — the exact wording is deferred to
  the human's sight at the PR that implements it, not preregistered or decided here.
- **24(c)** confirms Decision item 4's mechanism: a hover below a declared pixel-size
  threshold **refuses by name** (a typed, named refusal — e.g. sub-pixel, no honest
  single-feature answer), rather than snapping to a plausible-but-arbitrary feature or
  silently returning nothing.

These resolutions are recorded here as the state the preregistration
(`frontends/shell/RESIDENCY-PREREGISTRATION.md` §2c) cites and assumes; they do not
themselves accept or reject the candidate decision above, which still awaits the
preregistered measurement's evidence.

## Architect-gate clarifications to the candidate Decision (2026-08-31, appended — Proposed)

The architect gate at the complex's tip found the as-built code diverging from the candidate's
Decision text in three ways the evidence session would otherwise silently absorb. Proposed
clarifications (the human rules at acceptance):

1. Item 1's grid is *fixed for a dataset session and declared in shape, derived in position*
   from a bounded bootstrap query — the derivation, its declared row bound, and its unproven
   representativeness are part of the decision, not an implementation detail.
2. Item 2 requires partiality to be a **durable property of the resident set** — a truncated
   or superseded-partial tile is marked partial, is re-requestable when headroom returns, and
   no completeness claim ("Showing all N…") may be emitted while any covering tile is partial
   or unfilled.
3. Item 3's "never evict a tile intersecting the current viewport" admits one declared
   exception — the dedupe-owner cascade — or the cascade is replaced by a re-fetch marker.

Item 4 (sub-pixel pick refusal by name) had no implementation at the gate's tip; ADR-028's
candidate cannot be accepted or rejected on evidence until it exists, since the
preregistration's pick-agreement assertion has no subject without it.

## Gate-8 written answer and ruling (2026-09-02, appended — Proposed)

This section is ADR-011 gate 8's own written answer (C4: "the cut produces the written answer +
evidence; the ruling is the human's"). It does not change the Status line above.

**The evidence, both campaigns, gate-by-gate** (client-clock only,
`frontends/shell/RESULTS.md`'s two dual-arm sections — the P8 pre-fix campaign and the
Amendment-23/P10 post-fix re-measure over the same preregistered protocol at two different
commits; G1/G2/G5 out of scope in both — G1/G2 are 5 GB-fixture assertions, deferred per
Amendment 22; G5 is scored producer-side, outside this client-side instrument's reach by
Amendment 19's own resolution):

- **G7 (cold first-view, anti-cherry-pick): PASS, both campaigns.** Pre-fix: candidate p95 was
  49.3% of baseline's. Post-fix: candidate p95 257.8ms vs baseline p95 558.8ms, 46.1% — ~2.2×
  faster, stable across both campaigns and comfortably inside the 110% ceiling. `open-drain` was
  never the P9 paint fix's target, so the stability itself is evidence the gate measures what it
  claims to measure, not an artifact of the fix.
- **G3 (first-pixels per step-class): mixed pre-fix, materially improved post-fix.** Pre-fix:
  candidate won `pan`-median and `open-drain`; lost `pan`-tail and `zoom-in`. Post-fix: `zoom-in`
  and `zoom-out` flip outright to candidate (paint segment −85% / −93%); `pan` median stays
  candidate, tail stays baseline; `fit`/`zoom-to-layer` stay structurally uncomparable (baseline
  runs no-batch on both steps every trial, by construction of the trace order, not a missing
  measurement).
- **G4 (frame time, no regression vs. baseline): FAIL, both campaigns**, scored on the gate's own
  strict letter (no declared tolerance band). Pre-fix: candidate 1.8×-2.3× baseline. Post-fix
  **the shape of the failure changed, not merely its size**: the median gap closed to
  near-parity (1.12×, was 2.30×) while the tail widened (3.70×, was 1.81×) — traced, by direct
  per-step attribution rather than guessed, to the two named mechanisms below.
- **G6 (budget adherence): PASS, both campaigns**, structural per Amendment 21 (admission trims
  before insert; the ceiling is unexceedable by construction) — not a sampled measurement either
  time.
- **G1, G2, G5: out of scope, both campaigns.** Neither the pre-fix nor the post-fix evidence
  speaks to correctness-at-5GB, zero-refusal-at-5GB, or producer-side cancellation; this answer
  does not speak to them either. They remain the deferred 5 GB session's own evidence to supply.

**The two tail mechanisms, named by direct per-step attribution** (RESULTS.md, Amendment-23
section §5):

1. **Zoom-to-layer's sustained new-tile admission window.** The same step wins the candidate's
   worst-step p95 in all 7 post-fix trials (1079-1325ms). Its own first-batch paint is fast under
   the P9 fix (mean 92ms) — the cost is the step's ~20-23s wall-clock window requesting 83
   distinct tiles, the large majority genuinely new `ResidentBatch` admissions this trace has not
   seen before: a correct cache miss by the fix's own stated invalidation rule, not a defect in
   it, but a real, reproducible cost every one of the 7 trials paid.
2. **Pan-west's large-batch re-admission spike.** 5 of 7 post-fix trials show a reproducible spike
   (`duplicatesDropped` 10,140-11,098; `firstPixelMs` 2,587-2,974ms) — already-resident tiles
   re-delivered as fresh `ResidentBatch` objects; dedupe correctly drops the duplicate features,
   but each still misses the geometry cache as a new object. The other 2 of 7 trials show
   ordinary `pan-west` behaviour, confirming this is real and reproducible but intermittent, not
   universal.

**The human's ruling (2026-09-02), verbatim:** *"(d) — accept, with the two tail mechanisms
(zoom-to-layer's new-tile admission window; pan-west's re-admission spike) recorded as named
binding debt in ADR-028, the ADR-021-condition pattern."*

**Applying the ADR-021-condition pattern.** Per ADR-021's own 2026-08-13 precedent — a named
shortfall carried forward as a binding obligation on a specific future line of work, "resolved
there or explicitly re-deferred with reason, never silently dropped" — the two mechanisms above
are **binding debt on the ADR-011 tiling/LOD line of work**: neither may be dropped from a future
cut's scope without comment. Either mechanism gets its own preregistered gate and fix, or is
explicitly re-deferred with reason, at the point a future cut next touches tile admission,
`ResidentBatch` object identity, or the candidate residency planner. Whether that happens by
reopening ADR-011 gate 8's own text (rider 2 of the 2026-08-13 entry-0 resolution) or by a fresh
ADR-011 sub-gate is not decided here — only that the debt is named and tracked, not silently
absorbed into "the fix as scoped."

**Rider — this ruling does not itself accept ADR-028 (the human's own condition, verbatim):**
*"ADR-028's acceptance itself is NOT discharged by this ruling — it waits until walkthrough Part K
and the deferred 5 GB G1/G2 cells are in; if K's felt verdict or the 5 GB trace contradicts the
accept-class reading (error-shaped refusals still reachable, or the partial view illegible in
practice), the ruling reopens rather than stands."* Concretely: this section records the gate-8
ruling as **accept-class, conditionally** — the Status line at the top of this ADR stays
**Proposed** until both walkthrough Part K (`frontends/shell/MANUAL-WALKTHROUGH.md`, the operator
judgment of whether the declared-partial-view status and the sub-pixel pick refusal read as
honest and legible in practice, not merely check out mechanically) and the deferred 5 GB G1/G2
cells (Amendment 22, a separate headed session) are in. A contradicting result from either —
an error-shaped refusal still reachable at 5 GB, or the partial view proving illegible to the
operator in practice — **reopens this ruling** rather than leaving it standing on the evidence
recorded above. When both land clean, moving the Status line to Accepted, marking ADR-011 gate 8
met, and the `docs/02`/`docs/README` index entries are a subsequent, separate custodian action
recording an outcome already decided here — not a new judgment call.

## Design seed — pan-west's binding debt, a candidate mechanism (2026-09-02, appended — a seed for a future slice, not scheduled, not itself a proposal)

Recorded per the ADR-021-condition pattern's own discipline (binding debt is "resolved there or
explicitly re-deferred with reason, never silently dropped") so that whenever a future cut next
touches tile admission, `ResidentBatch` object identity, or the candidate residency planner, it
does not have to rediscover pan-west's own shape from nothing. **This is ADR-011 item 4's
"candidate mechanism" territory made concrete for the CURRENT single-origin implementation**
(ADR-011's own per-tile-origin proposal is untouched, unbuilt, and this seed does not depend on
it) — ADR-011 itself gains only a cross-reference pointer to here, per the point-don't-duplicate
discipline this project applies everywhere else.

**The candidate design.** Replace the render-layer geometry cache's current keying
(`buildLayers.ts`'s `WeakMap<ResidentBatch, CachedBatchGeometry>`, keyed on batch object
identity — see this ADR's own P9/P11 comment corrections above) with **request-identity keying**:
a structural key composed of —

1. **Open-generation** — a counter bumped on every dataset (re)open, so no cache entry ever
   survives across a close/reopen boundary by accident.
2. **Tile ID + grid frame** — spatial identity against the declared, derived-in-position grid
   (this ADR's own architect-gate clarification 1: the grid is fixed for a session but its
   position is bootstrap-derived, so the frame itself is part of the key, not assumed constant).
3. **Filter predicate identity** — so a filtered view's cache entries can never collide with a
   differently-filtered or unfiltered one.
4. **Render origin** — unchanged from today's need: local coordinates are origin-relative
   (`OffsetFrame`), so an origin move must still invalidate, exactly as it does now.
5. **A geometry-affecting style revision, per ADR-022** — a style edit that changes GEOMETRY
   (e.g. outline width crossing the zero/nonzero boundary, which changes whether
   `outlinePositionsFor` even runs) must invalidate; a paint-only edit (fill colour) must not,
   since it never touches this cache's own `polygons`/`outlinePositions` fields. Style v0's own
   class-C "no API equivalent, local state only" discipline (ADR-022) is what makes "geometry-
   affecting vs. paint-only" a decidable, small, closed set rather than an open one.

**Gated by a completed-untrimmed flag.** Request-identity keying applies ONLY to a tile whose
admission was completed and untrimmed. **Partial/trimmed tiles stay identity-keyed the current
way** (object identity, today's WeakMap) — never migrated to request-identity keying — because
Amendment 18 already established that a partial/trimmed tile's resident content is
interleaving-dependent: two requests carrying an identical request-identity key could legitimately
resolve to different trimmed content depending on timing, so a request-identity cache entry for a
partial tile would risk silently serving one trial's trimmed content against a different trial's
differently-trimmed request. Semantically unkeyable, not merely an engineering inconvenience —
Amendment 18's own nondeterminism is the reason, cited not re-derived.

**Constraints.** No content hashing on the hot path — the key stays structural/metadata-only, so
a lookup costs no more than today's object-identity `WeakMap` get. No wire/SKP change — entirely
`renderer`/`frontends/shell`-scoped, the protocol untouched. The escalation path, if
request-identity keying alone ever proves insufficient, is a **producer-minted etag** (the
kernel/producer stamping each tile response with a content-derived version the client could trust
directly) — that requires a wire change and **would be its own SKP ADR**, explicitly not proposed
or scheduled here, named only as the next lever if this one doesn't fully close the gap.

**Precondition before scheduling — the diagnosis pass, run 2026-09-02, result: genuinely open,
not answered by existing evidence.** The question this design's own value turns on: of pan-west's
re-admitted tiles in the P10 spiking trials, what fraction were previously completed/untrimmed
(the recoverable fraction under this design) versus previously partial/trimmed (unrecoverable by
any keying scheme, per the carve-out above)? A diagnosis pass over the seven P10 evidence files
(`frontends/shell/e2e/out/residency-harness-instrument-on-{1788291093560,1788291202624,
1788291490405,1788291615109,1788291881195,1788292007179,1788292257500}.json`, all still present
and intact) found this **not answerable from what's on disk**: every step, including `pan-west`,
carries only aggregate per-step counters (`tilesRequested`, `duplicatesDropped`,
`evictionsApplied`, etc.) — zero per-tile trim-status breakdown, in either the evidence JSON or
the raw per-trial logs. **The hook a future instrumented pass would read already exists as real
internal state, just never exported:** `tileIngest.ts`'s admission path computes
`trimmed = overBudget && toAdmit.ids.length < batch.ids.length` before calling
`tileSet.addBatch(tileKey, toAdmit, trimmed)`, and `TileResidentSet`'s own resident-tile record
carries a `partial: boolean` field, sticky (upgrades on a partial admission, never downgrades
back to `false`). A future pass would log, per re-admitted tile during `pan-west`, whether the
tile's PRIOR resident entry had `partial === true` at the moment it was superseded/duplicated —
new instrumentation and a re-run, not a re-read of P10's existing files. **Scheduling this design
without that diagnosis would be building on an assumption, not evidence** — record the
precondition as still open, not quietly dropped.

**Explicitly out of this seed's scope: zoom-to-layer's own tail.** ADR-028's OTHER named binding
debt (the sustained new-tile admission window) is a different mechanism — genuinely-new-tile
admission, first-time cache misses by construction, which the P9 fix's own doc comment already
says are correct to miss. Request-identity keying only helps when the SAME logical request
recurs; it has no purchase on a tile being admitted for the first time. Zoom-to-layer's tail
needs its own, different lever, not named here.

## Acceptance discharged (2026-09-02, appended — Accepted)

**The rider, quoted from this file's own earlier gate-8 section, discharged in full:** *"if K's
felt verdict or the 5 GB trace contradicts the accept-class reading (error-shaped refusals still
reachable, or the partial view illegible in practice), the ruling reopens rather than stands."*
Both halves are now in.

- **Walkthrough Part K** (`frontends/shell/MANUAL-WALKTHROUGH.md`) ran 2026-09-02. The core
  legibility judgments read favorably, not contradicting: K2's own verdict on the declared
  partial-view status, verbatim, *"it's better like this"* — a direct, positive comparison
  against the old ceiling-refusal banner. K3 raised a real, concrete, non-blocking tone
  suggestion (yellow instead of red for the within-budget case) — a follow-up for whenever the
  status styling is next touched, not a legibility failure. Two further findings — K4's
  scattered-gaps observation (folded into this section's own 5 GB reading below) and K6's
  sub-pixel-hover staleness deviation (a picking-freshness bug, unrelated to the partial-view
  status's own legibility) — are real and recorded in Part K's own result log, but neither
  contradicts "the partial view illegible in practice": the status itself, and the concept it
  communicates, read as clear and honest to the operator throughout.
- **The deferred 5 GB G1/G2 cells** (`RESULTS.md`'s own "The 5 GB G1/G2 cells — 2026-09-02 (P12)"
  section, above) ran 2026-09-02: **G2 PASS** — zero error-shaped refusals anywhere in the trace
  at 5 GB, the declared partial-view status shown instead, at the exact scale the whole cut exists
  for. **G1 supported-not-established** — an honest instrument gap (no rendered-⊆-authoritative
  cross-check exists in this preregistration's own tooling), not a contradiction of correctness.
  Neither rider condition fires: no error-shaped refusal was reachable, and the partial view did
  not read as illegible — it read as exactly what it claims to be.

**The ruling stands: (d), accept, with the two Polygons-scale mechanisms as named binding debt on
the ADR-011 tiling/LOD line of work** (this file's own gate-8 section, recorded verbatim
2026-09-02) — unchanged by this discharge, carried forward as-is.

**One scale-calibration addition, not a new binding-debt mechanism in the same class:** the 5 GB
cell surfaced that `zoom-to-layer` does not reach quiescence within its own 150-second per-step
bound at 5 GB scale (`RESULTS.md` §5, above) — the SAME admission-window shape named at Polygons
scale, but recalibrated: at 5 GB, fit-to-extent means fitting to the dataset's own full extent,
which no amount of tile-cache pacing, keying, or eviction can shorten, because the window's
length is proportional to the dataset, not to any caching inefficiency. **This finding is filed
against the LOD/aggregate-overview slice's own future problem statement, by name — not added to
the ADR-011 tiling line's own binding debt** (pan-west's design seed, above), because the lever
that would close it is different: overview/decimation work, not a better cache. Recorded here so
it is not rediscovered when that slice's own preregistration gets written.

**A second design seed, filed in `RESULTS.md` rather than duplicated here** (its own "5 GB G1/G2
cells" section, the "futility pruning + a quiescent-partial signal" subsection, appended
2026-09-02 as an operator follow-up in the same sitting): a candidate mechanism for the ADR-011
tiling line — NOT the LOD slice above, a different lever — that could retire most of the 5 GB
`zoom-to-layer` non-settle window without LOD, by recognizing when queued tiles beyond a
saturated eviction frontier are provably non-contributing and pruning them, then declaring the
partial view quiescent-settled rather than leaving it looking like open work. Its own explicit,
unmet precondition (verify the eviction-frontier argument against the actual eviction ordering in
code) is stated there, not repeated here. **UPDATE, 2026-09-02, architect consult: that
precondition has since been checked and does NOT hold** — admission is arrival-ordered, not
distance-ordered, and the 150-second window is a held, uncancelled queue (a `docs/01` principle 7
item), not futile traffic crossing a stable frontier. The correction, and a second, separately
undecided finding it surfaced (partial covering tiles are evictable during over-budget — a
second, undeclared exception to this ADR's own "never evict a tile intersecting the viewport,"
beyond the dedupe-owner cascade architect-gate clarification 3 already names), are both recorded
in full in `RESULTS.md`'s own section, not restated here.

**Finding 3 — the second undeclared eviction exception — is a NAMED OPEN ITEM, not resolved by
this update or by this ADR's own acceptance.** Per the human's own ruling, 2026-09-02: neither
declared nor fixed yet; its resolution — amendment-with-rationale (declaring it intended, the
same way clarification 3 already declares the dedupe-owner cascade) versus a fix (closing it) —
is decided from the debt slice's own 1a diagnosis phase evidence (specifically, whether evicting
partial covering tiles under over-budget pressure functions as a sensible pressure valve or as
harmful thrash), and is **due at 1b**. This ADR's acceptance (below) does not wait on finding 3's
own resolution — it is carried forward as accepted, named, binding-debt-adjacent open work, the
same way the two Polygons-scale mechanisms are, not a blocker to Accepted status.

**ADR-011 gate 8 is now marked met.** The written answer (this file's own gate-8 section), the
human's ruling (accept, with binding debt), and both discharge conditions (Part K, the 5 GB
cells) are all on record. ADR-011 itself remains Proposed and unmeasured on every other item and
gate (1–7) — this closes gate 8 only, per its own original text: *"what replaces whole-dataset
residency for the 5 GB case"* — the answer is this ADR's own Decision, now Accepted.

## Amendment 1 — finding 3 resolved: the second eviction exception is declared (2026-09-03, appended — Accepted)

**The human's ruling (DECISIONS-PENDING entry 27, 2026-09-03): option (i), amendment — the
behaviour is declared intended, docs only, no code change.** This section extends architect-gate
clarification 3 above (which it cannot rewrite — accepted ADRs are append-only): item 3's "never
evict a tile intersecting the current viewport" now admits **two** declared exceptions, not one —

1. **The dedupe-owner cascade** (clarification 3's original exception, unchanged).
2. **Partial covering tiles during over-budget.** While `overBudgetFlag` holds without headroom,
   the per-round protected-set computation includes only *complete* covering tiles — a durably
   partial, currently-untracked covering tile falls out of the protected set and is evictable
   despite intersecting the viewport. Mechanism traced in full by the 1a diagnosis spike
   (`spikes/viewport-residency-1a-diagnosis/README.md`, Q2): the protected set is built from
   `onCameraChange`'s per-round outcome arrays, which skip already-tracked tiles and drop
   headroom-starved candidates, and whose `alreadyResident` routing is gated on tile
   *completeness*, not mere residency. The eviction, when it fires, frees budget that is consumed
   productively and immediately by the incoming admission in the same synchronous call — the
   "pressure valve" half, code-provable.

**The reopen condition, per the ruling:** the visible-regression half is unmeasured — 1a could
not determine, without a runtime trace, how often an evicted partial covering tile's
previously-rendered content visibly disappears from the viewport before a later pan re-covers and
re-admits it. **Evidence of visible in-viewport holes attributable to partial-covering eviction
reopens this as a defect** — this declaration stands only while no such evidence exists.

Because the resolution is declaration, not fix, option (ii)'s consequences do not attach: the
gate-8 evidence above remains comparable as-is for future arms, and no re-measure obligation is
created. The settled-partial signal (the debt slice's own Item B), whenever built, must derive
its predicate accounting for this exception — an eviction under this clause frees vertices,
which reopens headroom, which reopens issuance, so "settled" may never be declared from a state
this exception can still change.

## Correction — the 150-second window's attribution (2026-09-03, appended)

The "Acceptance discharged" section above carries, from the 2026-09-02 architect consult, the
statement that *"the 150-second window is a held, uncancelled queue (a `docs/01` principle 7
item), not futile traffic crossing a stable frontier."* The attribution pass ordered by the
human on 2026-09-03 (`spikes/viewport-residency-1a-diagnosis/ATTRIBUTION-PASS.md`) recalibrates
the first half against the trial's own persisted session log: the hold mechanism is real code
exactly as cited, but the recorded window was overwhelmingly **continuous slow drainage** (~65
tile-stream terminals inside the calm-wait window at 3-way concurrency), not held-queue idle —
time-to-data upstream of paint dominates on direct records. The principle-7 obligation (scoped
cancellation, honest progress reporting) is unchanged and sharpened: continuous work was
indistinguishable from a stall in every operator-facing signal. The "not futile traffic" half,
and everything else in that section, stands as written.

## Amendment 2 — Scoped residency relief and the quiescence signal (2026-09-05, appended — Accepted per the human's entry-37 conditional approval; discharges the 1b principle-7/8 debt)

**Approval provenance.** The human's ruling (DECISIONS-PENDING entry 37): *"append; approved
provided the text declares only Item B's shipped behavior and carries reopen conditions — flag me
if either fails."* The original draft failed the second condition (no reopen conditions) and was
flagged rather than appended; this text is the cured form — every clause below verified against
the shipped code at the residency-debt cut's own tip, with the mandated reopen conditions carried.
The reopeners' exact wording, like all operator-facing strings, remains the human's to amend at PR
sight (24(b)).

**Context.** ADR-028 delivered viewport-bounded residency and the over-budget partial-view
contract but left the held-queue disposition (docs/01 principle 7) and an affirmative
settled-partial declaration (principle 8) as named 1b debt. The only cancel lever was a permanent
kill switch; no client signal distinguished actively-filling from queued-and-stalled or from
settled-partial.

**Decision, as shipped.**
(a) *Scoped relief (decisions 32a/33b/35).* The operator Cancel repoints to
`TileViewportStreamManager.relinquishOutstanding` plus the session's `relinquishFill`: every
in-flight tile stream is cancelled (the existing `cancel` SKP command, ADR-018 — no new wire),
the queued/mid-mint backlog is dropped, and — per entry 35 — the untiled first-look/reissue
stream is cancelled too whenever the manager's grid frame is already established (never in the
frameless bootstrap window, where the frame anchor lives; that boundary is documented and its
status variant states it). Every affected stream is reported distinctly (relinquish-cancelled,
relinquish-dropped, untiled-relinquish-cancelled — each distinguishable from an out-of-view
supersede and from a budget self-cancel). The lever never sets `stopped`, never clears residency,
never resets the grid frame — future planning is unaffected; the permanent kill is teardown-only.
Cancellation is asserted as a property (ADR-018 instants), never timed.
(b) *The quiescence signal.* Pure functions of client-observable session state: `fillActivity`
(stalled iff queued work exists while over budget without headroom) and `settledState` (settled
iff a plan has run, no re-plan is pending, no tile work is tracked, and the untiled stream is not
running; classified settled-complete / settled-partial / settled-partial-failure against the
fill-completeness predicate and the typed failure accounting). Surfaced through the existing
status union — no new SKP field (ADR-004 Amendment 4), no producer scan-progress dependency. The
settling moment itself emits; the signal never waits for a next batch or camera change to become
visible.
(c) *Honesty guarantees (the 1b reviewer-gate strengthenings, entry 36's rule "silence and
staleness never represent state").* A user-stopped fill can never read complete until a fresh
plan runs. No completeness claim is emitted while any covering-tile stream or the untiled stream
is outstanding, a re-plan is pending, or a covering failure stands unreplanned — failures feed
typed, generation-gated accounting rather than silence, with their own distinct partial-failure
reading. A stale completeness claim is cleared on the invalidating gesture. The relinquished
status is sticky until a genuine clearing transition, and its live-tense untiled variant retires
itself at that stream's own terminal — a claim never outlives its premise.

**Consequences.** Discharges ADR-028's 1b principle-7/8 debt; ADR-006 class-1/derived-state only;
no wire change (ADR-010 rule 1 untouched); all operator-facing wording is the human's per 24(b).
Nothing is silently absorbed: entry 36's implementation shipped with this amendment's own cut.

**Reopen conditions.** (1) Evidence that the scoped relief fails to visibly obey — a Cancel click
leaving filling running with the status unchanged — reopens the 32a/33b application as a defect.
(2) Evidence of a completeness claim rendered over a partial, failed, or mid-fill view — any
"Showing all N" while a covering tile is absent, partial, or failed, or any stream outstanding —
reopens the quiescence signal as a defect. (3) A contradicting felt re-verdict at the cut's
closing sitting reopens rather than stands (this ADR's own gate-8 rider pattern).

## Amendment 3 — the partial-covering eviction exception is withdrawn on its own reopen condition (2026-09-06, appended — Proposed until the human's word)

**This section fires Amendment 1's own reopen condition**, quoted from that amendment verbatim:
*"Evidence of visible in-viewport holes attributable to partial-covering eviction reopens this as
a defect — this declaration stands only while no such evidence exists."* The evidence exists.

**Context.** At the residency-debt close-out sitting (walkthrough Part L, 2026-09-06; candidate
arm, `fine`, polygons-100k, arm verified from the app's own session log), the human observed at an
over-budget zoom-out, verbatim: *"you see that he's rendering tiles for half a second, then they
disappear, and a new one appear and then disappear, constantly and then the last one rendered in
the north, left corner and stayed there."* An operator observation, not a measurement (docs/08: no
numbers, no claim). Mechanism, code-traced (DECISIONS-PENDING entry 44; the 1a diagnosis spike's
Q2): over budget, each admission evicts to make room; a just-admitted, budget-trimmed tile is
durably partial; a partial in-viewport tile falls out of the per-round protected set — exactly the
exception this amendment withdraws — so the next admission evicts it: admit, evict, admit, evict.
The session log of that window shows the other half: every zoom-out re-plan truncated the covering
set by 865 to 5,758 tiles beyond `MAX_QUEUED_TILES` while ~2,000 tile streams landed — a fill that
could never converge at that zoom. The human's ruling (entry 44), verbatim: *"we either fix it and
I re-do L5 to L9, otherwise is pointless."*

**What is WITHDRAWN.** Amendment 1's exception 2 — *"Partial covering tiles during over-budget"* —
only. Item 3's rule, *"never evict a tile intersecting the current viewport"*, returns to admitting
ONE declared exception.

**What is KEPT, unchanged.** Exception 1, the dedupe-owner cascade (architect-gate clarification 3),
and with it the divert-don't-blank behavior that keeps it honest (a protected suppressor is marked
partial, never evicted).

**What replaces it.** Protection is geometric: the set of tile keys covering the current viewport
bbox at the active grid level — the planner's own `tilesCoveringBbox` result for the round —
independent of any planning round's outcome arrays. A tile intersecting the viewport is protected
whether it is complete or partial, tracked this round or a prior one, or never requested at all.
The same set is what the completeness bookkeeping reads, so a covering tile that was never
requested can never be absent from the set a "Showing all N" claim is checked against (Amendment
2's reopen condition (2), closed by construction rather than by observation).

**Consequences.**
1. An over-budget view whose resident set is entirely in view has no pressure valve. The declared
   partial view plus its persistent status — the over-budget sentence with the paused suffix while
   tiles remain queued, or with the settled-partial suffix at quiescence; alternatives, never a
   sequence — is the entire answer (decisions 24(a)/(b)). A stable partial view replaces a
   flickering one. The exits are a real pan or zoom, which is what the settled-partial wording
   already tells the operator to do. This absorbing state is declared here, not discovered.
2. Amendment 1's settled-predicate caveat (*"an eviction under this clause frees vertices, which
   reopens headroom, which reopens issuance, so "settled" may never be declared from a state this
   exception can still change"*) becomes vacuous for the withdrawn clause — the predicate is
   strictly safer, not less safe. It is retained for exception 1.
3. ADR-006 class 1 / derived state only. No wire change; ADR-010 rule 1 untouched. Tile keys never
   cross a module or protocol boundary.
4. Finding 3, carried as a named open item "due at 1b" by this ADR's Acceptance-discharged
   section, is discharged here BY FIX rather than by declaration.
5. **Ruled by the human, 2026-09-06 (DECISIONS-PENDING entry 45), verbatim:** *"Amendment 3 =
   APPEND, clause 5 ruled — this is a fix, recorded as such: proposed stance, gate-8 ruling
   stands on its existing commits, no re-measure owed now, but any future cross-commit arm
   comparison must declare the eviction-policy change."* Amendment 1 stated, verbatim: *"Because
   the resolution is declaration, not fix, option (ii)'s consequences do not attach: the gate-8
   evidence above remains comparable as-is for future arms, and no re-measure obligation is
   created."* This amendment IS a fix, so that sentence's premise no longer holds, and the ruled
   stance replaces it: the gate-8 ruling stands on the evidence at its own recorded commits; no
   re-measure is owed now; the fix keeps the resident set nearer `MAX_RESIDENT_VERTICES` for
   longer at over-budget zoom-out (the same axis G4 measured, where G4 already fails on its strict
   letter), so any FUTURE arm comparison across this change must declare the eviction-policy
   change, and a fresh preregistered gate is owed only if a future cut wants to compare across it.
   The Part L re-run is a felt re-verdict and is never presented as a G4 re-measure.

**Reopen conditions** (Amendment 2's own pattern).
1. Evidence of a stuck-partial state that a real pan or zoom cannot exit reopens this as a defect.
2. A contradicting felt re-verdict at the L2-L9 re-run on the fixed build reopens rather than
   stands (this ADR's own gate-8 rider pattern).

**Provenance.** Drafted for the human's sight beside the implementing piece (branch
`cut/residency-debt-fix`, preregistered in `frontends/shell/RESIDENCY-DEBT-1B.md`'s close-out
section); appended to ADR-028 only on the human's word, at which point this PROPOSED file is
deleted in the same commit.

## Appended note, 2026-09-09 (on the human's word — DECISIONS-PENDING entry 66 = (d)): a declared exception to the protection rule past a bounded tile cover

**Trigger.** Release cut entry 60 bounds the tile cover BEFORE it is enumerated: a canvas hang at extreme zoom-out (docs/01 principle 7) is closed by refusing to materialise more than `MAX_COVERING_TILES` cells — 65,536 = 128 × `MAX_QUEUED_TILES`, declared in `frontends/shell/src/canvas/tileGridConstants.ts` — and keeping a centred `COVER_WINDOW_CELLS_PER_AXIS` (256 × 256) window instead. The trigger is a cover whose cell count exceeds that bound: from entry 60's own recorded arithmetic and no new measurement (about 3.63× cells per wheel notch), roughly six notches past "Zoom to layer".

**Consequence, in two paths.** Past the bound the windowed array is two things at once downstream. (i) It is the eviction-PROTECTED set (`candidateArmSession.ts` → `WorkingCanvas.tsx`'s `protectionSetFor`/`viewportTileKeys` → `tileResidentSet.ts`'s protected-membership tests): a resident tile that intersects the viewport but lies outside the window is evictable. (ii) It is the supersede KEEP-set (`tileViewportStreamManager.ts`'s `onCameraChange` loop, whose not-covered branch ends at `candidateArmSession.ts`'s `clearTile`): an in-flight in-view tile outside the window is superseded and BLANKED. Amendment 3's geometric rule — *"A tile intersecting the viewport is protected whether it is complete or partial, tracked this round or a prior one, or never requested at all"* — therefore holds inside the window only, at those zooms.

**The second deviation.** The `fits`/over-budget latch reads the windowed cover too — the same consumer in `candidateArmSession.ts` — so past the bound "fits" and over-budget are decided over the window, not over the true cover. Disclosed here, not repaired here.

**Unaffected: completeness.** A windowed cover sets `coveringTruncated`; `candidateArmSession.ts` latches it into `lastCoveringTruncated`, and `isFillComplete` refuses on that flag outright — no "Showing all N" claim is ever made over a windowed cover; the declared partial-view status shows. In KNOWN-LIMITATIONS' words for v0.1.0, the human's: *"at extreme zoom-out, more than ~6 wheel notches beyond Zoom to layer, tiles already drawn may vanish while still on screen; the status continues to report the view as partial."*

**Standing.** Accepted as the price of closing a principle-7 hang in the shipped arm; decided by the human (entry 66 = (d)), not by the code. The bound and the window are declared limits read from the code that enforces them, not measurements.

**Reopen.** Evidence of a visible in-viewport hole at the window regime reopens this as a defect. The geometric predicate that restores the rule at every zoom without enumeration — the cover's half-open index ranges (`coveringIndexRanges`) applied per resident tile, and the supersede keep-set closed the same way — is preregistered as the first post-tag piece (`RELEASE-0.1.md` Amendment 12, "Preregistration — entry 66 (b)"); its landing closes this exception by a further appended note on the human's word.

## Appended note, 2026-09-13 (on the human's word — entry 66 (b) landed): the 2026-09-09 exception is closed on both paths

*Appended on the human's post-tag directive of 2026-09-13: "#45 (66(b), with the ADR-028 closing note and 13b's retirement)". ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**What landed.** The geometric predicate preregistered at `RELEASE-0.1.md` Amendment 12 and expanded in `frontends/shell/ENTRY-66B-PREREGISTRATION.md` (with its §14 Amendments 1–4): a resident, tracked or queued tile is protected iff its (row, col) lies inside the cover's own index ranges — half-open in coordinate space, inclusive in index space — computed from the span, allocating nothing. Enumeration, `MAX_COVERING_TILES`, `COVER_WINDOW_CELLS_PER_AXIS` and the completeness bookkeeping are unchanged.

**Path (i) of the 2026-09-09 note (`:510`) is CLOSED.** Amendment 3's rule — *"A tile intersecting the viewport is protected whether it is complete or partial, tracked this round or a prior one, or never requested at all"* (`:461-462`) — again holds at every zoom, for eviction protection and for the supersede keep-set alike.

**Path (ii) of that note (`:512`) is CLOSED on the human's ruling (DECISIONS-PENDING entry 76).** The `fits`/over-budget latch now reads the true cover past the bound: it counts partial tiles among the resident set by membership, wherever a round's membership exists — the candidate arm always supplies one on a planned round; the no-membership fallback is today's window read, declared in code. Operator-visible consequence, declared: a view that read as fitting only because its window happened to be complete now reads over-budget / settled-partial past the bound.

**Named consequence of the keep-set half, as ruled.** A queued in-view tile outside the window survives the supersede prune and is re-checked at drain against the latest membership: still in view, it is issued as a `viewport_query` for a cell that round never enumerated, within `MAX_IN_FLIGHT_TILE_STREAMS` and `MAX_QUEUED_TILES`; out of view by then, it is dropped at drain and never issued. ADR-006 class 1 throughout; no wire change; tile keys still never cross a module or protocol boundary (`:478-479`). No performance claim is made or implied.

**KNOWN-LIMITATIONS 13b** retires with this landing. **Reopen.** The 2026-09-09 note's reopen sentence (`:518`) is discharged for both paths; a tile drawn and then vanishing while still on screen, or a `fits` reading that disagrees with the true cover, reopens this as a defect on the human's word.

## Amendment 4 — the within-generation qualification (2026-09-23, appended — Accepted)


**1. Scope, not substance.** Every residency statement this ADR makes is **scoped to one dataset-
session generation G**. This changes **no accepted rule**; it bounds the referent every rule
already had. Specifically:

- **Protection** — Amendment 3's geometric rule (*"A tile intersecting the viewport is protected
  whether it is complete or partial, tracked this round or a prior one, or never requested at
  all"*) protects tiles **of the current G**.
- **Completeness** — no completeness claim ("Showing all N…") survives an invalidation. A claim
  made under an invalidated G is stale by construction and is cleared, per Amendment 2(c)'s own
  rule that silence and staleness never represent state.
- **The declared partial view** and its persistent status describe the current G's resident set.
- **The over-budget latch**, `fits`, and the fill-completeness predicate are read within G.

**2. On invalidation.** Residency is **cleared**; in-flight streams are **cancelled through the
existing cancel** (the existing `cancel` SKP command, ADR-018 — no new wire, the same lever
Amendment 2(a) already repoints); **picks are refused** until reopen; and **late batches are
dropped by ticket**. A batch is attributed to a generation **via its ticket**; the client drops any
batch whose ticket belongs to an invalidated generation, so a late result never repopulates the
canvas.

**3. The drop is a second predicate at an existing site — no wire field.** The ticket already
reaches the batch: `frontends/shell/src/streaming/tileViewportStreamManager.ts:685` captures
`streamHandleAtStart = ticket.stream` at mint and `:699` passes it out through `onBatch`;
`viewportStreamManager.ts:189-212` has the same shape, with an existing supersede drop at
`:193-201` as the precedent this one sits beside. **Data plane: EMPTY DIFF.** Generation
attribution rides the existing ticket and no new wire field is introduced.

**4. Duties, split.** The **kernel** is the refusal authority: no ticket is minted or honoured
under an invalidated G. The **client** is the drop authority: a batch already in flight is dropped
at its sink. Both hold a ticket→generation mapping; neither puts it on the wire.

**5. Interaction with the appended note of 2026-09-09 — both stand.** That note declares an
exception past a bounded tile cover: past `MAX_COVERING_TILES` the windowed array is both the
eviction-protected set and the supersede keep-set, so Amendment 3's geometric rule holds **inside
the window only** at those zooms. That is a **spatial** narrowing of the protection rule. This
amendment is a **temporal** one. They compose and neither weakens the other: inside G, protection
is geometric within the window; outside G, there is nothing to protect. The note's completeness
guarantee is likewise per-generation — `coveringTruncated` refuses a completeness claim over a
windowed cover (`ADR-028:514`), and an invalidated G refuses one regardless of the cover.

**6. What this amendment does not do.** It states no new residency behaviour, retires no reopen
condition, discharges no binding debt, and touches neither the gate-8 evidence nor its ruling. It
attaches no number and no duration to anything.

**Acceptance (2026-09-23).** Amendment 4 is accepted on the human's word, after the N8 rerun on the merged build: `DECISIONS-PENDING.md`, the RULED 2026-09-23 (late) block, entry 119 item (4). Its text above is appended verbatim from the Proposed text block of `docs/adr/PROPOSED-amendment-to-ADR-028-within-generation-qualification.md` as it stood at 433413a, which this commit deletes: the blockquote markers are removed and the heading's date is filled; nothing else changes. Evidence: `frontends/shell/MANUAL-WALKTHROUGH.md` Part N rows N6, N7 and N8, operator-verified in its Part N run section. The drop of an ended generation's late results across a reopen is proven by tests and recorded mutations (PRs #100 and #101), not by a human run.

## Appended note, 2026-12-22 (the advisor's ruling under the delegation of 2026-11-13): a row lost with its owner keeps a tile incomplete, and is not counted as the render budget

*Appended under the advisor's ruling, by the delegation of 2026-11-13. ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**Trigger.** Amendment 2's reopen condition (2) is met. The probe of 2026-12-22 (`state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md`, cases B1g and C1) showed the complete sentence over a view with a delivered row missing. It ran the real session and resident set in one process, with the kernel's boundary replaced and the vertex cap lowered; it is not a run of the app. There are two causes. The clean end of a tile's stream cleared the partial mark that the loss of a shared row had set. And a camera change that cancelled one tile let go whole a tile in view that had given up a row to it. The piece `a-streaming-tile-that-loses-rows-still-reads-complete` is the answer to both.

**Completeness.** A tile that gave up a row as a duplicate, and then lost it when the row's owner was let go, is incomplete while that row is not in the resident set. It keeps the ids of the rows it lost. A row counts as back whichever tile delivers it, and as lost again if that tile is let go in its turn. The clean end of the tile's own stream does not by itself make it complete. While incomplete it is asked for again as any incomplete tile is.

**Protection.** The kept exception (clarification 3; Amendment 3) now holds when a tile is superseded, as it does when one is evicted: a suppressor that the last plan protects is kept with its loss recorded, and is not let go. The superseded tile itself always goes.

**The latch.** The note of 2026-09-13 says that the over-budget latch counts partial tiles. From this note on it counts, among the resident tiles the round's membership covers, those trimmed at the budget or stopped before their end. A tile whose only shortfall is a lost row is partial for completeness and for asking again, and is not counted.

**What is left.** On a supersede the protection is the last plan's view. A suppressor in the new view and outside the last one is not protected: it is let go whole with the superseded tile, and is a candidate in the same plan. A tile whose stream failed after it delivered is not answered here. The sentence for a part of the view that failed to load is not changed here; it is left to the piece on a tile whose stream failed.

**Consequences.** Such a view, at rest, reads as filled with some areas not loaded, and no longer as complete, nor as over budget for that reason alone. The "not loaded" sentence, for every cause, is cleared when a plan leaves tiles to fetch, as the complete sentence is, so it does not outlive its premise (Amendment 2(c)); nothing takes its place until the fill comes to rest or another status is sent. ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view in which a covering tile has lost a row that is not in the resident set, the "not loaded" sentence over a view whose only shortfall was a lost row that is back in it, or the over-budget sentence raised by a lost row alone, reopens this as a defect.

## Appended note, 2026-12-22 (the advisor's ruling under the delegation of 2026-11-13): a tile whose stream failed stays incomplete until one ends clean, and stopping its new stream is not counted as the render budget

*Appended under the advisor's ruling, by the delegation of 2026-11-13. ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**Trigger.** Amendment 2's reopen condition (2) is met. The probe of 2026-12-22 (`state/consults/2026-12-22-two-leads-beside-row-34-a-false-complete-sentence-probe-tester-report.md`, case A2) showed the complete sentence over a view in which a tile's stream had delivered rows and then failed: the next plan did not ask for the tile again. The piece `a-failed-tile-stream-that-delivered-rows-reads-complete-at-the-next-plan` is the answer.

**Completeness.** A tile whose stream failed is incomplete, and is asked for again as any incomplete tile is, until a later stream of it ends clean or a reissue lets every tile go. The session keeps this beside the resident set. It is not a partial mark, and a failure by itself does not reach the over-budget latch.

**The latch.** The note on a row lost with its owner says that the latch counts tiles trimmed at the budget or stopped before their end. From this note on, a tile the user stopped while a failure of it stood is not counted for that stop. A partial mark it already carried stays, and is counted.

**The failed-load sentence.** Within the render budget, the sentence for a part of the view that failed to load is cleared when a plan leaves tiles to fetch, as the complete and "not loaded" sentences are, so it does not outlive its premise (Amendment 2(c)). Nothing takes its place until the fill comes to rest or another status is sent.

**Consequences.** ADR-006 class 1; no wire change; no performance claim. A tile that always fails is asked for at each camera change over it, unless the over-budget flag or the queue's limit holds it back. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view with a covering tile whose stream failed and has not since ended clean, or the over-budget sentence raised by a failure or by stopping such a tile alone, reopens this as a defect.

## Appended note, 2026-12-23 (the advisor's ruling under the delegation of 2026-11-13): when the automatic fit replaces a move, the fitted view is asked for

> **Trigger.** Amendment 2's reopen condition (2) is met: in a run of the app (`state/consults/2026-12-22-apply-then-a-pan-before-the-first-batch-one-run-of-the-app-tester-report.md`), a map moved before a new filter's first batch was then fitted to that batch, and the complete sentence stood over a view whose tiles were not all asked for. The piece `apply-then-a-pan-before-the-first-batch-the-complete-sentence-over-a-view-never-planned` is the answer. **What changes.** When the automatic fit replaces a view that was planned or was waiting to be planned, the fitted view takes its place in the session's ordinary wait, and is planned when the wait ends, as a move of the map is. A later move or a new look takes its place in turn. Where no tile frame exists when the wait ends, the clean end of the first look plans the shown view, as before, unless a Cancel came first. While the fitted view waits, no completeness claim is made. **What does not.** The rules of the latch, the protection and the cover are unchanged, and so is the fit: it still replaces the move. **What is left.** A window enlarged after an automatic fit can show area that is not asked for until the next move. A Cancel pressed while the fitted view waits does not stop its plan if a tile frame exists when the wait ends, as a Cancel pressed just after a move does not. A map that has no size when the fit comes gives no view to ask for, and the fitted view is then not planned. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence over a view that an automatic fit placed on a map with a size, when no plan asked for the area shown at the fit, reopens this as a defect.


## Appended note, 2026-12-24 (the advisor's ruling under the delegation of 2026-11-13): the complete sentence also needs the view shown to lie inside the cover of the last plan

> **Trigger.** Amendment 2's reopen condition (2) is met: in two runs of the app (`state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-base-tester-report.md` and `state/consults/2026-12-23-a-larger-window-after-an-automatic-fit-the-run-on-the-release-branch-tester-report.md`), a window was enlarged after an automatic fit, and the complete sentence stood over ground that was never asked for. The piece `after-an-automatic-fit-a-larger-window-shows-area-never-asked-for-under-the-complete-sentence` is the answer. **What changes.** At rest and within the render budget, the complete sentence also needs every cell of the view shown to be in the cover of the last plan: the completeness check now reads the view shown beside the set that Amendment 3 names. It does not need this where the first look asked for no area, ended clean below its row limit, and its rows are whole. Where the need is not met, the "not loaded" sentence stands, or the failed-load sentence where a load failed. The complete sentence comes back when the view shown lies inside that cover again and every tile of the cover is whole. **What does not.** No request is added. The latch, the protection, the cover and the fit are unchanged, and so is the order of the sentences. **What is left.** The added ground is still not asked for until the next move or the next first look. The app does not know whether that ground holds features, so the "not loaded" sentence can stand past the edge of the data. It can also stand over tiles an earlier, wider plan still holds. During a move and the wait after it, the sentence that stood before stays, as before, unless the size of the map changes in that time and brings the view shown out of that cover or back into it: a sentence within the render budget can then be withdrawn, and nothing takes its place until the fill comes to rest or another status is sent. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence at rest over a view that needs a cell outside the last plan's cover, when the rows of that generation's first look are not all held, or that look asked for an area, was stopped, failed or reached its row limit, reopens this as a defect.

## Appended note, 2026-12-24 (the advisor's ruling under the delegation of 2026-11-13): once a plan has run, a failed first look no longer gives the failed-load sentence

> **Trigger.** The failed-load sentence could stand over a view whose every tile was whole, because the first look had failed. This is not Amendment 2's reopen condition (2), which speaks of a completeness claim. The piece of the form `governance/forms/frontends/A-FAILED-FIRST-LOOK-THE-THREE-UNTRUE-SENTENCES-PREREGISTRATION.md` is the answer. **What changes.** Each open, Apply or Clear begins a new first look, and a plan counts here only if it ran after that look began. Once a plan has run, a failure of the first look is not counted among the failures of the covering tiles: the failed-load sentence then needs a tile of that plan that failed, and where the note above says "where a load failed", it means such a tile; so does "failures" in Amendment 2 (c), once a plan has run. The plan's tiles, its cover, the view shown and the render budget decide the sentence, as the notes above say. A look that fails before any plan has run keeps its own sentences; in an open that came from a project, the one shown where no tile frame exists says how that project can be opened again. After an open has ended, this ADR's persistent status shows no sentence until the next open is admitted. **What does not.** The latch, the protection, the order of the sentences, the accounting of the tiles and the log line of the look's end are unchanged. No rest is declared while the look still runs. **What is left.** Once a plan has run, or after a Cancel, a failed first look is told only in the session log; the Console shows that a line was written there, and not what it says. Rows that no request for an area finds can be missing under the complete sentence, as items 31 and 90 of `KNOWN-LIMITATIONS.md` say. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The complete sentence at rest over a tile of the last plan's cover that failed or is not whole, or the failed-load sentence after a plan where only the first look failed, reopens this as a defect.

## Appended note, 2026-12-25 (the advisor's ruling under the delegation of 2026-11-13): the cause of a failed load is told on the attention strip and in Problems

> **Trigger.** The appended note of 2026-12-24 on a failed first look says that, once a plan has run or after a Cancel, a failed first look is told only in the session log. The piece of the form `governance/forms/frontends/A-FAILED-LOAD-SAYS-ITS-CAUSE-FULL-PREREGISTRATION.md` changes that. **What changes.** When the stream of a first look or of a tile started and then failed, and the app did not cancel it, no newer first look had been asked for, and the session did not end, the app raises a report in the attention strip and in Problems: a sentence, the code and the message, once for each code until a new first look is asked for. It does so before a plan, after one, and after a Cancel that left the look running. The report goes when it is dismissed, when a new first look is asked for, or at the next open. **What does not.** This ADR's persistent status, its sentences and when each shows are unchanged. So are the latch, the protection, the cover, the accounting of the tiles, the requests and the log lines. The end of the session keeps its own block. **What is left.** The cause of a later failure with a code already told, of a first look that failed after a newer one was asked for, and of a tile refused before its stream starts, is told only in the session log. A report speaks of a load and not of the view shown, so it can stand beside the complete sentence. The status sentence still advises a pan or a zoom over a row that stops every load that reads it. **Consequences.** ADR-006 class 1; no wire change; no performance claim. **Reopen.** A report that comes back after it was dismissed with no new first look asked for, or one shown for another open, reopens this as a defect.

## Appended note, 2026-12-26 (the advisor's ruling under the delegation of 2026-11-13): a Cancel also drops the view that waits to be planned

> **Trigger.** The note of 2026-12-23 on the automatic fit left this case: a Cancel pressed while a view waited to be planned did not stop that plan, and where a tile frame existed when the wait ended, filling started again by itself. The piece `a-cancel-inside-the-wait-after-a-move-or-a-fit-does-not-hold` is the answer. **What changes.** A Cancel now also drops the view that waits to be planned, a move's or a fitted view's, and a fit that comes after the Cancel starts no plan unless a later view was planned or waits. The stopped sentence then stands until a later view is planned, a new first look begins or the session ends. Amendment 2 (a) says that future planning is unaffected. This note reads that as saying which views are planned: a view that the map reports after the Cancel, and a first look asked for after it, are planned as they were before; what is dropped is the plan of a view that was waiting when Cancel was pressed. It does not say that such a later plan fills its view; one case where it does not stands below. **What does not.** What a Cancel stops otherwise, the first look of an open that it does not stop, the latch, the protection, the cover, the fit and the sentences are unchanged. **What is left.** A first look that still runs after the Cancel plans nothing at its end, as before. A move made after the Cancel, while no tile frame exists, is not planned if its wait ends before the first look does; a move made after that look has ended is, if the look left a tile frame. A map that is still moving when Cancel is pressed reports further views, and the last of them is planned as a later move is. After a Cancel stopped a tile that had delivered rows, and of which no failure stood, a later plan whose view covers that tile, while the map still holds it and before it has been loaded whole, sets the over-budget latch, because the latch counts a tile stopped before its end. At most as many of that plan's tiles as may load at once are asked for; any others are not asked for while the latch stands, and the status line gives the render budget as the reason, also where the view lies within it. This stood before this change, which does not repair it. The run in `state/consults/2026-12-24-a-cancel-just-after-a-move-run-r1-and-the-over-budget-line-after-a-cancel-third-start-tester-report.md` shows the outcome; the cause is read from the code; the node `over-budget-sentence-stays-up-through-a-fill` holds it. Where the view shown was already whole, the stopped sentence still says that the rest was not loaded, until the next plan or a new first look. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** A tile request after a Cancel, with no later change of the view and no new look before it, reopens this as a defect.

## Appended note, 2026-12-26 (the advisor's ruling under the delegation of 2026-11-13): a tile stopped by a Cancel is asked for again by a plan that covers it, and is not counted as the render budget

> **Trigger.** After a Cancel had stopped a tile that had delivered rows, a plan for a view that kept that tile asked for at most three tiles and held the rest, and the status named the render budget, also over a view within it. That met Amendment 3's first reopen condition. **What changes.** A tile stopped by a Cancel is kept in the session's record of tiles that ended short, beside those whose stream failed, and the Cancel no longer marks it as cut short on the canvas. A plan whose view covers it asks for it again, as for any incomplete tile. No view that covers it reads complete before a stream of it has ended clean, or a new first look has let every tile go. After a Cancel alone, a later plan therefore no longer sets the over-budget latch. Amendment 2 (a)'s sentence that future planning is unaffected now holds of how such a plan asks for its tiles; which views are planned after a Cancel stays as the note of 2026-12-26 says. **What it supersedes.** The latch paragraphs of the two notes of 2026-12-22, in what they say of a tile stopped before its end: of the resident tiles the round's membership covers, the latch now counts those cut at the budget, by a trimmed batch or by the session's own stop for the budget, and none for a user's stop alone. The first look's rows are still marked when that look reached its row limit, and the latch still does not count them. And, in the note on a Cancel that drops a waiting view, its passage on a tile that had delivered rows when a Cancel stopped it, with the words that point to that passage. **What does not change.** The latch still counts a tile that the budget cut, also through a Cancel. What a Cancel stops, the protection, the cover, the drain rule and the words of every status sentence are as before; when some of them are shown changes. **What is left.** A tile that the budget cut makes each plan whose view holds it set the latch, also for a view that needs less, until a new stream of it ends clean with no batch cut: without headroom nothing new is asked for, with headroom at most three tiles are, and the rest waits. The node `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view` holds it. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The over-budget sentence raised by a Cancel alone, or the complete sentence over a view that covers a tile a Cancel stopped and no later stream finished, reopens this as a defect.

## Appended note, 2026-12-26 (the advisor's ruling under the delegation of 2026-11-13): a move made after a Cancel, while the first look runs and no tile frame exists, ends that Cancel

**Trigger.** A move made after a Cancel, whose wait ended before the first look of an open did, was not planned: the look ended, the stopped sentence stood, and the view was not asked for until the next move. The piece `a-move-made-after-a-cancel-before-the-first-load-has-ended-is-not-filled` is the answer. **What changes.** When a view that the map reports after a Cancel has waited its ordinary wait, no tile frame exists and the first look that the Cancel left running still runs, that Cancel ends. If that look then ends clean and leaves a tile frame, the map has a size and no further Cancel came, the view shown at its end is planned once; if a further view is waiting at that moment, the end of its wait plans it instead. The stopped sentence is withdrawn when the Cancel ends, before any plan runs. That claims no completeness: Amendment 2 (c) holds, and the line is empty until a status of the fill, of the render budget or of a failed load is sent. **What it narrows and supersedes.** Amendment 2 (c) says that the stopped sentence of a look still running "retires itself at that stream's own terminal": it can now go earlier, as said here. The note of 2026-12-24 on a failed first look says that after a Cancel such a failure is told only in the session log; the note of 2026-12-25 changed that for the attention strip and Problems, and where a later view has ended the Cancel, the status line tells it too. In the note of 2026-12-23 on the automatic fit, "unless a Cancel came first" now needs a Cancel after the last reported view. In the note of 2026-12-26 on a Cancel that drops the waiting view, the sentences that a first look still running plans nothing at its end, and that a move made while no tile frame exists is not planned if its wait ends before that look does, hold only where no later view has ended the Cancel; and the stopped sentence has this one more end. The note of 2026-12-26 on a tile stopped by a Cancel leaves the question of which views are planned to that note: it is now read with this one. **What does not.** A Cancel with no later reported view, and one pressed after such a view, hold as before. The latch, the protection, the cover, the fit and the words of every sentence are unchanged. **What is left.** After a look that failed with rows on the map, the next move fills. Where a later view has ended the Cancel, and the look then ends clean with no geometry, or the map has no size at that end, nothing is planned and the line is empty. The count in the stopped sentence of a look still running is the count at the press. A Cancel with no later move over a view already whole still says that the rest was not loaded. A map still moving when Cancel is pressed reports further views, and they end the Cancel. Where the look had passed the render budget before the Cancel ended, the line does not say so until the look's next batch or its end. A map made larger right after an automatic fit reports no view, so it does not end a Cancel. A Cancel sent while no tile frame exists and no first look holds a stream is not ended by a move whose wait ends before the look does; the app draws no Cancel button at that moment. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** After the last Cancel, pressed while a first look was running, the map, which has a size, reports a view; that look, or the last of those that replaced it, then ends clean while the map has a size, and leaves a tile frame; and, although the session goes on, no plan asks for the view shown at that end or for the last view that the map reported or was fitted to: this reopens this as a defect.

## Appended note, 2026-12-26 (the advisor's ruling under the delegation of 2026-11-13), on release/v0.2: a tile stopped by a Cancel is asked for again by a plan that covers it, and is not counted as the render budget

**Trigger.** After a Cancel had stopped a tile that had delivered rows, a plan for a view that kept that tile asked for at most three tiles and held the rest, and the status named the render budget, also over a view within it. That met Amendment 3's first reopen condition. **What changes.** A tile stopped by a Cancel is kept in the session's record of tiles that ended short, beside those whose stream failed, and the Cancel no longer marks it as cut short on the canvas. A plan whose view covers it asks for it again, as for any incomplete tile. No view that covers it reads complete before a stream of it has ended clean, or a new first look has let every tile go. After a Cancel alone, a later plan therefore no longer sets the over-budget latch. Amendment 2 (a)'s sentence that future planning is unaffected now holds of how such a plan asks for its tiles; this note does not change which views are planned after a Cancel. **What it supersedes.** The latch paragraphs of the two notes of 2026-12-22, in what they say of a tile stopped before its end: of the resident tiles the round's membership covers, the latch now counts those cut at the budget, by a trimmed batch or by the session's own stop for the budget, and none for a user's stop alone. The first look's rows are still marked when that look reached its row limit, and the latch still does not count them. **What does not change.** The latch still counts a tile that the budget cut, also through a Cancel. What a Cancel stops, the protection, the cover, the drain rule and the words of every status sentence are as before; when some of them are shown changes. **What is left.** A tile that the budget cut makes each plan whose view holds it set the latch, also for a view that needs less, until a new stream of it ends clean with no batch cut or the map lets the tile go: where the latch already stands and there is no headroom, nothing new is asked for; otherwise at most three tiles are, and the rest waits. The node `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view` in main's plan holds it. On this branch rows the map already holds are counted again when their tile is loaded again, so near the budget the new stream of a stopped tile can itself be cut. A Cancel pressed while a view waits to be planned, a move's or a fitted view's, still does not stop that plan if a tile frame exists when the wait ends, as the note of 2026-12-23 says; that plan now asks for its tiles as any other plan does. A move made after a Cancel while no tile frame exists is not planned if its wait ends before the first look does. **Consequences.** ADR-006 class 1; no wire change; no performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5. **Reopen.** The over-budget sentence raised by a Cancel alone, or the complete sentence over a view that covers a tile a Cancel stopped and no later stream finished, reopens this as a defect.

*This note was written on `release/v0.2` on 2026-12-26 and speaks of that branch. The one merge of the branch into main, on 2026-12-27, brought it here; nothing above it was changed.*

## Appended note, 2026-12-27 (the advisor's ruling under the delegation of 2026-11-13): a tile cut at the render budget sets the latch at a plan only while the tiles that plan protects hold the declared part of the budget

**Trigger.** In a run of the app on main (`state/consults/2026-12-26-an-area-cut-at-the-render-budget-then-a-zoom-in-tester-report.md`) a zoom in, a small pan, and a zoom out and in did not bring back a tile that the budget had cut. That met Amendment 3's first reopen condition. The piece `an-area-cut-at-the-render-budget-is-not-asked-for-again-while-it-stays-in-view` is the answer. **Decision.** At a plan, a tile that the budget cut and that the view covers sets the over-budget latch only while the tiles that plan protects (the view's own tiles, and the first look while its extent meets the view) together hold at least the declared part of the ceiling (`HEADROOM_REFETCH_FRACTION`). Below that part it does not, and it is asked for again as any incomplete tile is. A cut at an ingest sets the latch as before. What is protected, the cover, the order in which tiles are let go, the headroom rule, the drain rule and the words of every status sentence are unchanged; what a plan asks for, and when some of the sentences are shown, changes with the latch. **What it narrows.** The notes "the 2026-09-09 exception is closed on both paths", "a row lost with its owner keeps a tile incomplete, and is not counted as the render budget", "a tile whose stream failed stays incomplete until one ends clean, and stopping its new stream is not counted as the render budget" and "a tile stopped by a Cancel is asked for again by a plan that covers it, and is not counted as the render budget", in what each says the latch counts: for a cut tile at a plan it now holds only at or above that part. Of what the last of them leaves: a cut tile no longer makes each plan whose view holds it set the latch. Its clause "without headroom nothing new is asked for" holds only where the latch is up when the plan begins and stays up. A plan that begins with the latch down can ask for up to three tiles without headroom, let the rest wait and set the latch at its end; a plan that lowers the latch then asks without that test. Its clause "with headroom at most three tiles are, and the rest waits" no longer holds, because headroom means that the sum is below that part, and the latch goes down. The first look still never counts as a cut tile; while it is protected, its vertices count in the sum. The note above this one whose heading says "on release/v0.2" speaks of that branch: for main, the notes above it hold, as this note narrows them. **Consequences.** Once a plan finds the protected tiles below that part, the exits that Amendment 3 names in its consequence 1 ask for a cut tile again, within the bounds on tiles. While they hold that part or more and the latch stands, a move asks for nothing, and the declared partial view of that consequence stands. ADR-006 class 1; no wire change; no performance claim. No eviction rule changes; a later comparison of arms across this change declares it all the same, as consequence 5 asks for Amendment 3's own change. **What is left.** A view whose protected tiles hold that part or more keeps its area cut, also where the status line says that filling is paused until the next pan or zoom. The first look is protected whole while its extent meets the view. One tile that holds that part by itself, or with the first look for as long as the view meets it, is not asked for again by a zoom in. A tile with a feature larger than the room is asked for and cut once at each plan below that part. A row can be lost because the tile that held it was let go during the new load; the note on a row lost with its owner says what follows. A tile can still be loading when a plan sets the latch, the plan that asked for it or a later one: if it then ends clean, the budget sentence can stand over a view that is whole until the next plan or a new first look. **Reopen if** a plan whose protected tiles hold less than that part leaves a cut tile of its view neither loading, waiting, asked for nor refused, though the bounds on tiles did not leave it out, or sets the latch for it; or if a run meets a budget sentence at rest over a view that is whole.

## Appended note, 2026-12-22 (the advisor's ruling under the delegation of 2026-11-13): rows whose stored box cannot place them are held under one key for a whole generation

*Appended under the advisor's ruling, by the delegation of 2026-11-13. ADR-028 is accepted and immutable; this is an appended note, and nothing above it is edited.*

**Trigger.** A row whose stored box is missing, not finite or out of order cannot be relied on to answer a tile's area. One statement now reads such rows of the whole file under the active filter, up to its row limit (ADR-034's Note of 2026-12-22; ADR-038). Decisions 1 and 2 speak of tiles alone, so what the client does with these rows is declared here.

**Holding.** The rows are held under one reserved key that is not a grid cell. It is protected at every plan and is not let go for distance or for room. It goes when the filter changes, when a new generation starts, or when the session ends. A row another tile brought first stays that tile's; if that tile is let go, the loss is recorded on the key as on any protected tile, unless the row came after a cut, and the statement is asked again after the next plan that finds the row still missing, unless it has ended at a limit.

**The share.** The key holds at most `MAX_UNPLACED_ROWS_VERTICES`, half of the resident ceiling. A batch that would take the key past the share is cut at a whole row. Unless that batch is also cut by the render budget, or a plan asks for a tile before the end, the rest of the statement is read to its end for its count, and the client neither decodes nor holds it. Once that end has come, the status at rest, but for the one after a Cancel, gives the count where it is above zero and says that more such rows were found than the map loads, and they are not asked for again in that generation. After a Cancel or a failure before that end, the statement is asked for again once the tiles of the next plan have ended. Where a plan that asks for a tile has cancelled it, it is asked for again once the tiles of that plan have ended, unless a Cancel comes first. This is a declared limit and not the stuck partial state of Amendment 3's reopen condition 1; a new filter starts again.

**What it costs a tile.** These rows count against the same ceiling. A tile in view can therefore be trimmed while such rows outside the view stay. That view reads as over the render budget. The statement gives way to tiles: a plan that asks for a tile cancels it first or, where its ticket is still being minted, cancels that ticket when it arrives. A plan that asks for no tile leaves it running.

**Completeness.** The view is not settled while the statement is being asked for or is running. The complete sentence also needs the statement to have ended with a count of zero, no limit reached and no row of it lost.

**A cut by the render budget.** At rest, but for the one after a Cancel, it reads as the render budget, also where the rows that were cut lie outside the view, and it does not raise the over-budget latch. The statement is asked again after each later plan whose tiles have ended with the latch down, at most once a plan. In a view whose own tiles fill the budget it is cut again.

**Consequences.** ADR-006 class 1. This piece changes no wire; it uses the request member and the counted end that land with it (`protocol/skp/SKP-V0.md`; ADR-038). No performance claim. Any later comparison of arms across this change declares it, by Amendment 3's consequence 5.

**Reopen.** The complete sentence over a view while the statement is not answered, has a count above zero, reached a limit or lost a row; a statement cut by the render budget that is not asked again after a plan whose tiles have ended with the latch down; or a statement that a plan cancelled and that is not asked again once that plan's tiles have ended, with no Cancel between, reopens this as a defect.

**Added on 2026-12-28, after the build gates** (the advisor's ruling ADV-2026-12-28-11 under the human's delegation of 2026-11-13; "The latch" and "What it narrows" are the architect's words).

**The latch.** The note of 2026-12-27 whose heading ends "a tile cut at the render budget sets the latch at a plan only while the tiles that plan protects hold the declared part of the budget" compares a sum of what the plan protects. These rows are left out of that sum: they are protected and take room, but their vertices never keep the over-budget latch up, and they are never let go to make room for a cut tile.

**A sentence of this note that does not hold as written.** Under "A cut by the render budget" this note says: "In a view whose own tiles fill the budget it is cut again." While the over-budget latch is up at rest the statement is not asked for at all. What holds: where the tiles of the view and the first look leave less room than these rows need up to their share, it is cut again after each such plan.

**What it narrows.** In the note of 2026-12-24 on a failed first look: the failure sentence no longer needs a tile of that plan that failed; it also stands when this statement failed or was refused. In the same note, rows that no request for an area finds can still be missing under the complete sentence where a stored box is in order but does not enclose its row, or where a row is left out without a count; no longer where the box is missing, not finite or out of order. The note of 2026-12-25 on the cause of a failed load does not cover this statement: its cause is written to the session log alone. In the note of 2026-12-27 on a tile cut at the render budget, the reopen condition on a budget sentence at rest over a view that is whole is not met by this statement's own cut.

**Added on 2026-12-31** (the advisor's ruling ADV-2026-12-31-73 under the human's delegation of 2026-11-13). Under "What it narrows" the note added on 2026-12-28 says of this statement: "its cause is written to the session log alone." With the piece "four lines of the session log keep their code and lose their free text" that no longer holds as written: where this statement fails, the session log has a message, a code with no message, or only the word `unknown`.

**Added on 2027-01-01** (the advisor's ruling ADV-2027-01-01-29 under the human's delegation of 2026-11-13). A change of the filter stops the first look it replaces, also before a tile frame exists; only the look of the current generation may set the frame. A first look refused for want of a connection while no plan stands is named in the status line. But for the one request that a refused change of the filter sends for the filter before, nothing then asks by itself: the next settled change of the view plans that view where a tile frame and a usable box column exist, and asks for the whole look again where they do not.

## Appended note, 2027-01-01 (the advisor's ruling under the delegation of 2026-11-13): the complete sentence goes when a reported view reaches beyond ground known to be whole

**Context.** Amendment 2, part (c), asks that a stale completeness claim is cleared on the gesture that makes it stale. The note of 2026-12-24 on the view shown left the time of a move open. The piece of the form `governance/forms/frontends/A-COMPLETE-SENTENCE-DOES-NOT-OUTLIVE-A-CAMERA-CHANGE-FULL-PREREGISTRATION.md` is the answer; these words are ruled in ADV-2027-01-01-62. **Decision.** When the map reports a view, the session withdraws a standing complete sentence, also the one with counted rows, in that call, unless the view lies in the last plan's cover, or the first look held every row and its rows are still whole, or every tile of the view is whole. It does so at most once in one wait. No other sentence takes its place at that moment. **Supersedes.** In the note of 2026-12-24 on the view shown, the statement that the earlier sentence stays during a move and its wait. It still holds for the other sentences, and for a complete sentence that one of the three conditions keeps. **Consequences.** ADR-006 class 1; no wire change. No request, plan, cover, protection or wording changes. A view that changes without a report is judged as before, without the third condition. The order in which the map and the line are painted is not shown. No claim of performance is made. A later comparison of arms or of builds that is timed by the status line declares this change. **Reopen if** a complete sentence stands over a reported view that none of the three conditions covers, or if the report of a view itself takes away any other sentence.

The words of the consequences above are ruled in ADV-2027-01-01-66.
