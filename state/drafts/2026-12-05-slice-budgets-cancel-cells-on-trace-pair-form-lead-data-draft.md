*The lead-data agent's draft of the full form for the PLAN node `slice-budgets-cancel-cells-on-trace-pair`, drafted read only in a detached checkout at main `d96e5406b12e89dc2060c18a13095db238c39b61` (ADV-2026-12-05-07 item 6: prepared only; no build and no run before the advisor has read the draft). Its dispatch noted at 2026-12-05T05:20:05Z (the hold note). Filed by the custodian from the agent's final message, received before 2026-12-05T05:36:16Z (date -u, the hold note), saved by script from the harness's persisted copy of that message, which carried no indent (70348 bytes, sha256 ba088e45762b6d1704b05103c51636e81d4ef8a5c1460fb4b97ab0a8b2c9148c); the agent wrote no file. Nothing is committed as a form from it until the advisor has read it. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-05T05:19:59.553Z to 2026-12-05T05:36:03.150Z, 173 on claude-opus-5-5; Grep, Read, Glob only, and no call naming the custodian's live checkout.*

---

SBC FORM DRAFT: governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md; LINES: about 351 changed (kernel/tests/slice_budgets.rs about +236/-109, kernel/RESULTS.md +6/-0), an estimate; RUNS: one timed harness run of record (estimate 4 to 8 min, bound 30 min) in a shared hold on a machine with no other run of ours, plus one release build in a shared hold (estimate 20 to 50 min, bound 90 min) and four script checks in shared holds (600 s each, verify-quotes 900 s); OPEN POINTS: OP1 the rule for a trial whose pair cannot be derived (blocks dispatch, not the draft); OP2 notes on the cancellation rows that use other intervals (blocks nothing); OP3 the hold for the timed run of record, shared or the custodian's exclusive hold (blocks the run, not the draft)

Blocking question (dispatch): OP1. A drafted default is written into the code. If the advisor picks another rule, the code in §2 changes by amendment before dispatch.
Blocking question (the run): OP3. The drafted default is a shared hold on a machine with no other run of ours.
No file was written, so this report has no sha256. The custodian computes it at filing.

## Facts of point 1, each with its place (read at d96e5406, nothing run)

- **The harness cells.** `kernel/tests/slice_budgets.rs`, test `measure_the_slice_against_docs_08`, has two blocks: "Cancellation, case 1: mid-stream" and "case 2: before the first batch". Each scores `observed.duration_since(sent_at)`:
  - `sent_at` is the client's `Instant::now()` taken just before `cancel(&mut c)`.
  - `observed` is `dp.registry.snapshot().last()`'s `observed_at()`. The data-plane adapter's reader task stamps it in its CANCEL arm, as `state.observe_cancel(Instant::now())`, before `source_cancel.cancel()` (`protocol/data-plane/src/adapter_ws.rs`, `drive`).
  - The artifact labels this interval "producer-side", and the module doc says "same clock". Neither is ADR-018's pair.
  - Also kept: `to_terminal` (from `sent_at` to the terminal frame) and `batches_after_cancel`.
- **ADR-018's pair and its clock.** ADR-018 item 2 scores `cancel_requested` to `cancel_observed` "on the producer's clock". The quiescent instant is reported with no budget. Item 3 puts the verdict on p50 and p95 and always reports the max; the clarification under item 6 makes a failed p95 MISSED. The Consequences rule out rescoring existing measurements and differencing them against later figures. `docs/08_Testing.md`, Performance budgets, the cancellation line, points to ADR-018.
- **The trace, read without changing trace.rs.** `spatial_engine::trace` is `pub mod trace` in `engine/src/lib.rs`.
  - Its public API: `start(TraceKey) -> Option<TraceGuard>`, which refuses while another trace runs; `TraceGuard::trace()`; `Trace::first`, `segment_ms` and `dropped`; and the constants `CANCELLATION_REQUESTED`, `PRODUCER_CANCELLED` and `PRODUCER_FINISHED`, with `TRACE_BUFFER_RECORDS` = 4096.
  - Kernel tests already read the pair this way: `cancel_reaches_the_producer_directly_and_is_observed_on_its_own_clock` (`kernel/tests/skp_admission.rs`) and `cancellation_holds_with_pruning_in_the_path` (`kernel/tests/first_batch_factorial.rs`).
  - No product code starts a trace (the doc comments in `engine/src/stream.rs` and `kernel/src/lib.rs` say so, and a search agrees).
  - `CancelToken::cancel` stamps `CANCELLATION_REQUESTED` once per token, before it publishes the flag (`engine/src/cancel.rs`).
  - `PRODUCER_CANCELLED` is stamped at the producer's cancel exits in `engine/src/stream.rs`, but not on the arm where `tx.send(...)` fails because the receiver has gone (`.map_err(|_| EngineError::Cancelled)`). `governance/forms/engine/STREAM-CANCEL-RETURNS-LEFT-UNMARKED-PREREGISTRATION.md`, its OPEN-2 (a), settled that this arm is not an observation.
  - `PRODUCER_FINISHED` is stamped last in the producer thread's closure.
- **Rows in kernel/RESULTS.md that score the budget, with their intervals.**
  - Client pre-send to adapter receipt:
    - first section, Results table: the mid-stream and before-first-batch rows, both "met", n 30;
    - second section, Results table: the "mid-stream, index in path" and "before the first batch" rows, both "met";
    - third section, "Results against `docs/08`": the "mid-stream" and "before the first batch" rows, both "met". Their scope text does not name the interval's ends; the harness the section names, `kernel/tests/indexed_budgets.rs`, computes them as adapter receipt minus `sent_at` at main.
  - The canceller's instant to the worker's return:
    - second section: the index-build and identity-scan rows;
    - third section: the scan-phase, grid-population (no verdict), index-build ladder and identity-scan rows.
  - Fifth section: one row from `cancel()` to the consumer's next return (stream at scale), and one row to `boundary::execute` returning (publish A6, the quiescent instant, which ADR-018's Consequences already address).
  - Sixth section (C1 to C4) and the seventh and ninth sections' re-assertions: ADR-018's pair itself.
  - All three client-to-adapter sections were measured on 2026-08-05 or 2026-08-06, before ADR-018 was accepted on 2026-08-08.
- **What CANCEL-RESCORE measured.** `governance/forms/kernel/CANCEL-RESCORE-PREREGISTRATION.md`, cells C1 to C4: publish cancellation on the 5 GB fixture, n 7, scored from requested to the publish side's observed, plus an "acknowledged" figure up to `boundary::execute`'s return. C5 is tracing overhead and C6 is consistency. Its Amendment 1 finds the observed figures of C2 to C4 vacuous. It did not measure the viewport stream through the data plane.

## The form's whole text

````markdown
# kernel: the slice harness's cancellation cells scored on ADR-018's pair, read from the engine trace, with the client-to-adapter interval kept as a reported figure and the earlier rows noted, not rescored; full form, both gates

*File: `governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md`. PLAN node `slice-budgets-cancel-cells-on-trace-pair`, lane `kernel-protocol`.*
*Drafted by lead-data (claude-opus-5-5) on the custodian's brief, by reading only, in a detached checkout at main d96e5406b12e89dc2060c18a13095db238c39b61. The advisor reads the draft first. The custodian then commits it as its own commit on main, before any code, and sets the node's `gate` to this path.*
*Append-only once committed. Self-references are by section, amendment and item, never by line. An amendment made after any outcome has been seen says so in its first line.*

**Authority.** The advisor's ruling ADV-2026-12-05-07 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-07-the-table-ceiling-measurement-goes-next-s3-full-form-both-gates-slice-budgets-placed-behind-it-prepared-only.md`), item 6, made under the human's delegation of 2026-11-13. It is not the human's words. Item 6's four sub-points, verbatim, byte-copied from that file:

```text
   - Its record says it is never queued until the human places it. That is of 2026-10-04; placements are delegated since 2026-11-13. I place it, and I name it to the human in the digest so that they can overturn it.
   - For now it is prepared only: the form may be drafted, by reading, when a place is free. No build and no run before I have read the draft.
   - The draft says, from the record and `docs/08`: what the reference hardware is; how many timed runs it needs, how long each is, and which kind of hold each takes under the machine's rule; that the piece reads `engine/src/trace.rs` and does not change it; how the existing rows of `kernel/RESULTS.md` are noted and not rescored.
   - A verdict on a `docs/08` row is not part of this piece. It comes to me after the measurement, as its own matter, and I say then whether it goes to the human.
```

Where this form carries out each sub-point: the reference hardware, §0 F9 and §6; the timed runs, their durations and their holds, §6; reading `engine/src/trace.rs` without changing it, §0 F3, §2 item 5 and §8 item 1; the notes, §2 item 3. Items 2 to 5 of the ruling belong to another piece, and this form uses them only as a model.

**Origin.** Round 52, item 4, which chose option (1) for OPEN-4 of `governance/forms/kernel/TIMING-ASSERTIONS-UNDER-CONTENTION-PREREGISTRATION.md` (its Amendment 1, the OPEN-4 row). Fable's round-52 advice, item 2 (`state/directives/2026-10-04-fable-advice-round-52.md`), is advice, not a ruling. In paraphrase: say how the existing "met" rows are to be read, with a dated note beside them and no rescoring.

**Class.** Full form, both gates (the ruling's item 6). The piece re-aims a `docs/08` measurement under ADR-018, so §21a's full gating applies (`governance/AUTONOMY.md` §21a). Its test file alone also passes §21c's 150 lines. No five-line form is committed (round 25, item 2 (e)).

**Reuse index** (the custodian's line, carried byte for byte): No prior art recorded for "a benchmark harness that scores cancellation latency on the engine trace pair, cancel requested to the producer's cancel observed, keeping the client-to-adapter interval as a reported figure". Research it before planning an implementation.

## §0. Disclosure

- Reasoned from the code at d96e5406. Nothing was built or run for this form. Each cite is by file and section, symbol or test name. If the dispatch base differs, the tree at the dispatch base is authoritative, and I1 checks it.
- **F1. The cells and the interval they score.** `kernel/tests/slice_budgets.rs` holds one test, `measure_the_slice_against_docs_08`. It is `#[ignore]`d, refuses a debug build (`refuse_debug`) and runs on `#[tokio::test(flavor = "multi_thread", worker_threads = 4)]`.
  - Case 1 (mid-stream): connect, START, grant 100,000, drain two batches, take `sent_at = Instant::now()`, send CANCEL, drain to the terminal.
  - Case 2 (before the first batch): START with no credit, sleep 50 ms, `sent_at`, CANCEL, drain.
  - Each case scores `observed.duration_since(sent_at)`. `observed` is the registry's `observed_at()`. The adapter's reader task stamps it in its CANCEL arm as `state.observe_cancel(Instant::now())`, just before `source_cancel.cancel()` (`protocol/data-plane/src/adapter_ws.rs`, `drive`).
  - So the scored interval runs from the client's instant before the send to the adapter's instant when it parses the frame. Each case also keeps `to_terminal` (from `sent_at` to the terminal frame) and `batches_after_cancel`.
  - Declared constants: `CANCEL_TRIALS` = 30 per case, `RECV_DEADLINE` = 60 s. `pct` is nearest rank.
  - The hard gates (`misses`, then `assert!`) are p95 < 100 ms for each case, at most one batch after cancel, and the producer-resident peak within its bound.
  - The artifact, `target/slice-evidence/slice-budgets.json`, labels the interval "producer-side". Its `clock_note`, and the module doc's fourth bullet, call the two ends one clock.
  - The fixture is `target/fixtures/slice-budgets/polygons-100k.parquet`, written by the harness. The data plane is `EngineSourceFactory`'s (`host`).
- **F2. ADR-018's pair and its clock** (`docs/adr/ADR-018-what-cancellation-acknowledged-means.md`):
  - item 1 names three instants;
  - item 2 scores the budget on `cancel_requested → cancel_observed`, with the quiescent instant reported beside it and no budget;
  - item 3 puts the verdict on p50 and p95, and the max is always reported;
  - the acceptance clarification under item 6 makes a failed p95 MISSED.
  
  Two passages, each verbatim and byte-copied from that file. The first is a sub-line span from the start of item 2's paragraph, with its emphasis marks: "**Measured on the producer's clock** — the thread that owns the operation — never across a clock". The second is from the Consequences: "**Existing measurements are not retroactively rescored.**"
  
  `docs/08_Testing.md`, Performance budgets, the cancellation line, says ADR-018 defines the word and that the 100 ms figure is unchanged. ADR-018's Note of 2026-11-22 reads `cancel_requested` as stamped inside the cancellation call. In the data-plane path that is the canceller's thread (the adapter's reader task). Both stamps are offsets from the trace's single `Instant` origin.
- **F3. The trace, read and not changed.** `engine/src/trace.rs` (`spatial_engine::trace`, `pub mod trace` in `engine/src/lib.rs`):
  - API:
    - `start(TraceKey) -> Option<TraceGuard>` returns `None` while a trace runs;
    - the guard stops the trace on drop;
    - `TraceGuard::trace() -> Arc<Trace>`;
    - `Trace::first(name)`;
    - `Trace::segment_ms(from, to)`, which is `None` when an end is absent or the pair runs backwards;
    - `Trace::dropped()`.
  - Buffer: `TRACE_BUFFER_RECORDS` = 4096, drop-with-count. Its doc asks for the drop count to be printed beside every derived figure.
  - Stamps:
    - `CANCELLATION_REQUESTED` is stamped by `CancelToken::cancel` (`engine/src/cancel.rs`), once per token, before the flag is published. In this path `EngineCancel::cancel` (`kernel/src/lib.rs`) calls it.
    - `PRODUCER_CANCELLED` is stamped in `engine/src/stream.rs` at the pre-prepare check in `produce`, after `execute_guarded`, in `classify` and `classify_fetch_panic`, at the loop top, in the row loop, and at the check after assembly.
    - It is not stamped on the arm where `tx.send(...)` fails because the receiver has gone (`.map_err(|_| EngineError::Cancelled)`). `governance/forms/engine/STREAM-CANCEL-RETURNS-LEFT-UNMARKED-PREREGISTRATION.md` (OPEN-2 (a)) settled that a disconnect is not an observation, and that on that path `segment_ms` is `None`.
    - `PRODUCER_FINISHED` is stamped last in the producer thread's closure, below the lease's fate.
  - No product code calls `start` (the doc comments in `engine/src/stream.rs` and `kernel/src/lib.rs`, and a search under `engine/src`, `kernel/src` and `protocol`).
  - Kernel tests already read the pair through this API: `cancel_reaches_the_producer_directly_and_is_observed_on_its_own_clock` (`kernel/tests/skp_admission.rs`, through the data plane, one sample) and `cancellation_holds_with_pruning_in_the_path` (`kernel/tests/first_batch_factorial.rs`, engine-direct, a re-assertion).
  - `spatial_engine` is already a dependency of `spatial-kernel`, and this harness already imports `spatial_engine::fixture`. Reading the pair therefore needs no change to `trace.rs`, a dependency, the lockfile, a build flag or CI.
- **F4. Whether a trial's pair can be derived, by reading only.** In the data plane the writer sends TERMINAL from the halt path without waiting for the producer (`drive`), and `BatchStream::drop` cancels without joining the producer (the comment on `EngineSource`'s drop in `kernel/src/lib.rs`). So `PRODUCER_CANCELLED` and `PRODUCER_FINISHED` may be stamped after the client has the terminal.
  - A producer blocked in `tx.send` when the flag is set does one of two things. It reaches a stamped exit if the pump takes one more item, or it returns through the unstamped arm if the receiver is dropped. Reading does not establish which happens, in either case.
  - Phase R evidence (`state/consults/2026-10-04-timing-assertions-under-contention-reproduction.md`, R-3 and R-4) read the trace immediately, with no wait for the producer. `PRODUCER_CANCELLED` was present in 18 of 20 alone and in 1 of 20 under load. Present stamps were microseconds after the request. A different instrument, read early, so the figures are a prior and not a prediction of this piece.
- **F5. The rows of `kernel/RESULTS.md` that score the cancellation budget, and their intervals.**
  - Client pre-send to adapter receipt, the rows this piece notes:
    - the first section ("# `docs/08` budget results — first `engine/` slice"), its "## Results" table: the two rows on "Cancellation acknowledged < 100 ms", mid-stream and before the first batch, "met", n 30, measured 2026-08-05 with this harness. The mid-stream row's scope text says the adapter's stamp is "Producer-side";
    - the second section ("# Second section — 2026-08-05, the index-in-path pass over pieces 1–4a"), its "## Results" table: "Cancellation < 100 ms — mid-stream, index in path" and "— before the first batch", both "met", from `kernel/tests/indexed_budgets.rs`;
    - the third section ("# Third section — 2026-08-06, the ScanOnly / reused-connection / cancellable-phases cut"), its "## Results against `docs/08`" table: "Cancellation < 100 ms — mid-stream" and "— before the first batch", both "met". Their scope text does not name the two ends. The harness the section names, `kernel/tests/indexed_budgets.rs`, computes both, at main, as adapter receipt minus `sent_at`. The section's tree pin is a combined hash, not a git commit.
  - Other intervals, not noted here (OP2):
    - second and third sections: the index-build, identity-scan, scan-phase and grid-population rows, from the canceller's instant before `cancel()` to the worker's return;
    - fifth section: the stream-at-scale row (`cancel()` to the consumer's next return) and the publish A6 row (to `boundary::execute` returning, which ADR-018's Consequences already address);
    - sixth section C1 to C4, and the seventh and ninth sections' re-assertions: ADR-018's pair itself.
  - All three noted sections were measured before ADR-018's acceptance on 2026-08-08. In each, the Results table is followed by a blank line and a `---` rule.
- **F6. What CANCEL-RESCORE measured** (`governance/forms/kernel/CANCEL-RESCORE-PREREGISTRATION.md`, with its Amendment 1; `kernel/RESULTS.md`, sixth section):
  - publish cancellation on the 5 GB fixture, cells C1 to C4, n 7, scored from requested to the publish side's observed, with a quiescent figure to `boundary::execute`'s return;
  - tracing overhead (C5) and consistency (C6);
  - Amendment 1 finds the observed figures of C2 to C4 vacuous, leaving C1 alone real.
  
  It did not measure the viewport stream through the data plane. No figure here is compared with it.
- **F7. CI on a branch that changes `kernel/tests/slice_budgets.rs` and `kernel/RESULTS.md`:**
  - Governance CI (`.github/workflows/governance-ci.yml`) runs on the pull request, because its `pull_request` paths include `**/*.rs`. Its `plan` job runs `node --test`, `verify-cites`, `verify-quotes`, `verify-test-claims`, `verify.mjs`, the queue and site drift checks, `moved-map` and `forms-layout`.
  - `verify-mutation` is in no workflow.
  - Product CI — Rust (`product-ci-rust.yml`, `kernel/**`) builds every test target in debug on windows-2022, ubuntu-24.04 and macos-latest, runs the ordinary suite, and lists the ignored tests. It never runs this harness (its header, "No performance claim").
  - `rust-fmt.yml` runs `cargo fmt --check` (`**/*.rs`).
  - The shell and viewer workflows do not run. The triggers of `dco.yml`, `exposure-scan.yml` and `ported-notices.yml` were not read.
- **F8. The machine's rule.** THE MACHINE paragraph of the human's fourth direction of 2026-10-06 (`state/directives/2026-10-06-machine-script-adopted.md`, item 3). In paraphrase:
  - heavy means more than two cores for more than about three minutes, or any timed measurement;
  - every heavy command runs inside a shared hold;
  - an agent never takes an exclusive hold;
  - exit codes 96 to 99 belong to the script;
  - a timing-sensitive failure seen in a shared run is not recorded as a failure; it goes to the custodian, who re-runs it alone.
  
  Fable's note (a) there, which is advice, says exclusive holds are the custodian's alone. ADV-2026-11-20-29, item 2, defines a quiet machine as one with no other run of ours from start to end. ADV-2026-12-05-05, item 5, puts the `scripts/plan` checks a form names inside shared holds, each with a bound and its exit code logged. `governance/AUTONOMY.md` §37 requires that a wait loop sleep at least one second a turn and carry a hard timeout (paraphrase).
- **F9. The reference hardware.** `docs/08_Testing.md`, Performance budgets, verbatim, byte-copied: "Budgets are tested on fixed reference hardware profiles so numbers are comparable across commits." `docs/08` names no profile. Its note of 2026-08-06 says CI is not one, and that the harnesses are run by an operator.
  - `CLAUDE.md`'s Environment names the software profile: Windows 10 Pro 22H2, MSVC, WebView2.
  - The first section's scope names the machine its figures came from: Intel Core i9-9980HK, 8 cores and 16 threads, 63.7 GiB of RAM, Windows 10 Pro 22H2 build 19045.
  - The harness writes `hardware_profile()` into its artifact.
  - Whether this machine is that one, and whether a shared machine counts as a fixed reference profile for a `docs/08` verdict, cannot be told by reading. `governance/forms/scripts/GUARDIAN-PARITY-GIT-TIMEOUT-UNDER-LOAD-PREREGISTRATION.md` reads a shared machine as not a reference profile. That reading belongs to the verdict matter (§2 item 6), not to this piece.
- **F10. The custodian's branch fact** (the custodian's, not read by the drafter). At this form's commit, the custodian records which branches with a commit main lacks change `kernel/tests/slice_budgets.rs` or `kernel/RESULTS.md`. Any such branch is I10 before dispatch.

## §1. May and may not claim

- **The question, in one sentence.** On this harness's two declared cases, 30 trials each, through the data plane in one release process, what are p50, p95 and the max of ADR-018's pair, read from one engine trace per trial (from `CANCELLATION_REQUESTED` to `PRODUCER_CANCELLED`), and in how many trials can the pair not be derived? The client-to-adapter interval and the quiescent interval are reported beside it, each with no budget.
- **May claim**, from the run of record at commit A (§2 item 4), on the machine whose hardware string the artifact records:
  1. Each case's pair figures as the artifact records them: p50, p95, min and max, or `null` under OP1's rule; the count of trials that cannot be derived; the per-trial samples; and the trace drop counts.
  2. Each case's reported figures, each named by its own two instants: client to adapter, and requested to `PRODUCER_FINISHED`.
  3. That the harness's own hard gates did or did not hold at A, as its log shows.
- **May not claim:**
  - a verdict on any `docs/08` row. That goes to the advisor after the measurement, as its own matter (the ruling's item 6);
  - that the shared machine is a fixed reference hardware profile (F9);
  - any comparison or difference with a figure of another session, another section, CANCEL-RESCORE or the earlier rows. The harness's within-session rule and ADR-018's Consequences both forbid it;
  - that the client-to-adapter figure is an ADR-018 interval, or that the requested-to-finished figure has a budget;
  - anything about the streaming, memory, selectivity or open cells, whose code is unchanged and which are not re-aimed here;
  - any figure for macOS or Linux;
  - that a trial whose pair cannot be derived was cancelled late. It shows only that the producer left through an exit that does not stamp, or that the trace dropped records.
- **Note for the architect** (not this form's decision). ADR-018 item 1 requires every cancellation figure to name its pair of instants. The reported client-to-adapter figure names its own two instants, which are not ADR-018's, and says so. Whether item 1 admits such a figure as a reported one is the gate's reading. The node's record keeps it, by round 52, item 4.
- **Posture, listed so that the gates can read it.** The three posture sentences are each gate's own, not this form's. Untouched:
  - `engine/**`, `engine/src/trace.rs` among it; `protocol/**`; `kernel/src/**`; every other test file;
  - the wire and every SKP message;
  - `docs/08_Testing.md`, ADR-018 and every ADR;
  - every dependency, `Cargo.toml`, `Cargo.lock`, every build flag and every workflow;
  - in `slice_budgets.rs`: every constant already declared, the fixture spec, the streaming, memory, selectivity, open and canary cells, and the after-cancel and resident gates;
  - every existing line of `kernel/RESULTS.md`, and `KNOWN-LIMITATIONS.md`;
  - no operation is added, and no ADR-006 class changes.
- **Seams.** The harness reads the trace through its existing public API (F3), as `kernel/tests/skp_admission.rs` does. It reads the data-plane registry through `observed_at` and `batches_after_cancel`, unchanged. No product interface, option, callback, export or accessor is added.
- **Operator-visible text:** none changes.

## §2. The change, declared before code

1. **What each cell scores, and what it keeps as reported.** Both cancellation cases keep their steps. One trace is started per trial, before the connection, and is read and dropped after the producer has finished.
   - Scored: ADR-018's pair, `segment_ms(CANCELLATION_REQUESTED, PRODUCER_CANCELLED)`, from a trace with no dropped records. The 100 ms budget, n 30, p95 and nearest rank are unchanged.
   - Reported, no budget:
     - client to adapter, the interval the cells scored before, renamed and kept;
     - requested to `PRODUCER_FINISHED`, the quiescent instant ADR-018 item 2 requires to be reported;
     - `to_terminal` and `batches_after_cancel`, unchanged;
     - each trial's drop count.
   - The hard gates (`misses` and the `assert!`s) are computed on the pair. The after-cancel and resident gates are unchanged.
   - The artifact names each figure's pair. Its "producer-side" label, `clock_note` and the module doc's "same clock" bullet are reworded.
2. **The new code, written out whole, each replacing a named existing piece of `kernel/tests/slice_budgets.rs`.** The worker may change only what rustfmt or the compiler requires of the text below, and lists each such change in the PR body. Any other change stops the work (I2).

   **R1. Replaces the module doc's fourth bullet under "What this harness may and may not be used for"** (from "Both ends run in **one process**" to "rather than in the browser."):
   ```rust
   //! - Both ends run in **one process**. Cancellation is **scored on ADR-018's pair**, read from the
   //!   engine trace (`spatial_engine::trace`): `CANCELLATION_REQUESTED` (`cancel_requested`) to
   //!   `PRODUCER_CANCELLED` (`cancel_observed`), two offsets from one trace's single `Instant`
   //!   origin. The client's `Instant` before the CANCEL send to the adapter's `Instant` when it
   //!   parses the frame is **reported beside it with no budget**; it is not ADR-018's interval. No
   //!   clock-relation bound is needed for either, and none is claimed. That is the reason
   //!   cancellation is measured here rather than in the browser.
   ```

   **R2. Added after the `use spatial_engine::fixture::...` line:**
   ```rust
   use spatial_engine::trace::{self, Trace, TraceKey};
   ```

   **R3. New items, inserted after `json_u64s` and before the "Harness plumbing" divider:**
   ```rust
   // ---------------------------------------------------------------------------------------------
   // ADR-018's pair, read from the engine trace (`spatial_engine::trace`, read and not changed)
   // ---------------------------------------------------------------------------------------------

   /// The wait for a trial's `PRODUCER_FINISHED` checks once, then once a second, up to
   /// `RECV_DEADLINE`: a wait loop sleeps at least one second a turn and carries a hard timeout
   /// (`governance/AUTONOMY.md` §37).
   const TRACE_POLL: Duration = Duration::from_secs(1);

   /// One cancellation trial, read from its own trace once the producer has finished.
   struct TracedCancel {
       /// ADR-018's scored interval, `CANCELLATION_REQUESTED` to `PRODUCER_CANCELLED`, in ms. `None`
       /// when either end is absent or the pair runs backwards (`Trace::segment_ms`).
       observed_ms: Option<f64>,
       /// `CANCELLATION_REQUESTED` to `PRODUCER_FINISHED`, the quiescent instant, in ms. Reported
       /// beside the pair with no budget (ADR-018 item 2).
       quiescent_ms: Option<f64>,
       /// Records the trace's ceiling refused (`Trace::dropped`). A trial with any is not scored.
       dropped: u64,
   }

   impl TracedCancel {
       /// The scored figure, or `None` when the pair is not derivable from this trial's trace.
       fn scored(&self) -> Option<f64> {
           if self.dropped == 0 {
               self.observed_ms
           } else {
               None
           }
       }
   }

   /// Starts one trial's trace. This binary holds one test and no product code starts a trace, so a
   /// refusal is a defect and fails by name.
   fn start_trace(case: &str, trial: usize) -> trace::TraceGuard {
       trace::start(TraceKey {
           dataset: DATASET.to_string(),
           label: format!("slice-budgets-cancel-{case}-{trial}"),
           ..Default::default()
       })
       .unwrap_or_else(|| panic!("{case} trial {trial}: another trace is running in this process"))
   }

   /// Waits until the producer has stamped `PRODUCER_FINISHED`, its last stamp, so that every stamp
   /// of this trial is in its trace and none can land in the next trial's; then reads the trial.
   /// Bounded by `RECV_DEADLINE`: past it the run fails and names the wait.
   async fn read_traced_cancel(tr: &Trace, case: &str, trial: usize) -> TracedCancel {
       let deadline = Instant::now() + RECV_DEADLINE;
       while tr.first(trace::PRODUCER_FINISHED).is_none() {
           assert!(
               Instant::now() < deadline,
               "{case} trial {trial}: no PRODUCER_FINISHED in the trace within {RECV_DEADLINE:?} of the terminal"
           );
           tokio::time::sleep(TRACE_POLL).await;
       }
       TracedCancel {
           observed_ms: tr.segment_ms(trace::CANCELLATION_REQUESTED, trace::PRODUCER_CANCELLED),
           quiescent_ms: tr.segment_ms(trace::CANCELLATION_REQUESTED, trace::PRODUCER_FINISHED),
           dropped: tr.dropped(),
       }
   }

   /// A case's scored samples, and how many of its trials had no derivable pair.
   fn case_scores(trials: &[TracedCancel]) -> (Vec<f64>, usize) {
       let scored: Vec<f64> = trials.iter().filter_map(TracedCancel::scored).collect();
       let underivable = trials.len() - scored.len();
       (scored, underivable)
   }

   /// p50, p95, min and max over a sorted, non-empty sample (`pct`'s nearest rank).
   fn summary(s: &[f64]) -> [f64; 4] {
       [pct(s, 0.50), pct(s, 0.95), s[0], s[s.len() - 1]]
   }

   fn json_opt(x: Option<f64>) -> String {
       x.map_or_else(|| "null".to_string(), |x| format!("{x:.3}"))
   }

   fn json_opt_f64s(v: &[Option<f64>]) -> String {
       let body: Vec<String> = v.iter().map(|x| json_opt(*x)).collect();
       format!("[{}]", body.join(", "))
   }
   ```

   **R4. Replaces the whole "Cancellation, case 1: mid-stream" block,** from its divider comment to the end of its `for` loop:
   ```rust
       // ---- Cancellation, case 1: mid-stream ----------------------------------------------------
       //
       // Generous credit, so the producer is genuinely in flight — generating, framing and writing —
       // when the CANCEL frame arrives. **Scored on ADR-018's pair, read from this trial's engine
       // trace:** `CANCELLATION_REQUESTED`, stamped inside `CancelToken::cancel` when the adapter
       // cancels the source on parsing the frame, to `PRODUCER_CANCELLED`, stamped by the producer
       // when it reads the flag. **Reported beside it with no budget:** the client's `Instant`
       // immediately before the send to the adapter's own `Instant` when it parses the frame (not
       // ADR-018's pair), and `CANCELLATION_REQUESTED` to `PRODUCER_FINISHED`, the quiescent instant.
       // One trace per trial: started before the connection, read once the producer has finished,
       // and dropped before the next trial.
       let mut mid_traced = Vec::new();
       let mut mid_client_to_adapter = Vec::new();
       let mut mid_after = Vec::new();
       let mut mid_to_terminal = Vec::new();
       for trial in 0..CANCEL_TRIALS {
           let guard = start_trace("mid", trial);
           let mut c = connect(&dp).await;
           start(&mut c, params(None)).await;
           grant(&mut c, 100_000).await;

           let t0 = Instant::now();
           let mut col = Collected::default();
           drain(&mut c, &mut col, t0, Some(2)).await;
           assert_eq!(
               col.batches, 2,
               "trial {trial}: the stream was under way before the cancel"
           );

           let sent_at = Instant::now();
           cancel(&mut c).await;
           drain(&mut c, &mut col, t0, None).await;
           let to_terminal = sent_at.elapsed().as_secs_f64() * 1000.0;

           assert_eq!(col.terminal, Some(wire::TERM_CANCELLED), "trial {trial}");
           let states = dp.registry.snapshot();
           let s = states.last().expect("stream");
           let parsed = s.observed_at().expect("the adapter parsed the cancel");
           mid_client_to_adapter.push(parsed.duration_since(sent_at).as_secs_f64() * 1000.0);
           mid_after.push(s.batches_after_cancel());
           mid_to_terminal.push(to_terminal);
           c.close(None).await.ok();
           mid_traced.push(read_traced_cancel(&guard.trace(), "mid-stream", trial).await);
           drop(guard);
       }
   ```

   **R5. Replaces the whole "Cancellation, case 2: before the first batch" block,** from its divider comment to the end of its `for` loop:
   ```rust
       // ---- Cancellation, case 2: before the first batch ----------------------------------------
       //
       // The case a flag polled between batches cannot serve. No credit is granted, so nothing is
       // ever delivered; the query is running when the CANCEL arrives. docs/08's budget says "any
       // operation", and an operation that has produced nothing is one of them. Scored, reported and
       // traced as case 1.
       let mut early_traced = Vec::new();
       let mut early_client_to_adapter = Vec::new();
       let mut early_after = Vec::new();
       let mut early_to_terminal = Vec::new();
       for trial in 0..CANCEL_TRIALS {
           let guard = start_trace("early", trial);
           let mut c = connect(&dp).await;
           start(&mut c, params(None)).await;
           tokio::time::sleep(Duration::from_millis(50)).await;

           let t0 = Instant::now();
           let sent_at = Instant::now();
           cancel(&mut c).await;
           let mut col = Collected::default();
           drain(&mut c, &mut col, t0, None).await;
           let to_terminal = sent_at.elapsed().as_secs_f64() * 1000.0;

           assert_eq!(col.batches, 0, "trial {trial}: nothing was ever delivered");
           assert_eq!(col.terminal, Some(wire::TERM_CANCELLED), "trial {trial}");
           let states = dp.registry.snapshot();
           let s = states.last().expect("stream");
           let parsed = s.observed_at().expect("the adapter parsed the cancel");
           early_client_to_adapter.push(parsed.duration_since(sent_at).as_secs_f64() * 1000.0);
           early_after.push(s.batches_after_cancel());
           early_to_terminal.push(to_terminal);
           c.close(None).await.ok();
           early_traced.push(read_traced_cancel(&guard.trace(), "before-first-batch", trial).await);
           drop(guard);
       }
   ```

   **R6. Replaces `let mid_sorted = sorted(&mid_latency);` and `let early_sorted = sorted(&early_latency);`** in the hard-gates part:
   ```rust
       // ADR-018 item 2's pair carries the verdict. A case with any trial whose pair is not
       // derivable gets no p50 and no p95 (the form's OPEN POINT 1, as ruled), and is a miss by name.
       let (mid_scored, mid_underivable) = case_scores(&mid_traced);
       let (early_scored, early_underivable) = case_scores(&early_traced);
       let mid_sum = (mid_underivable == 0).then(|| summary(&sorted(&mid_scored)));
       let early_sum = (early_underivable == 0).then(|| summary(&sorted(&early_scored)));
       let mid_ca_sorted = sorted(&mid_client_to_adapter);
       let early_ca_sorted = sorted(&early_client_to_adapter);
   ```

   **R7. In `write_artifact`'s format string:** the `"clock_note"` line, and the whole `"cancellation"` object from `"cancellation": {{` to its closing `}},`, are replaced by:
   ```text
     "clock_note": "both ends run in this process. The scored pair is two offsets from one trace's single Instant origin; the reported client-to-adapter figure is two Instants of this process. No clock-relation bound is needed and none is claimed",
   ```
   and
   ```text
     "cancellation": {{
       "budget": "docs/08 — cancellation acknowledged < 100 ms, any operation, scored as ADR-018 defines it",
       "scored": "ADR-018's pair, read from one engine trace per trial: CANCELLATION_REQUESTED (cancel_requested, stamped inside CancelToken::cancel when the adapter cancels the source) to PRODUCER_CANCELLED (cancel_observed, stamped by the producer); both are offsets from the trace's single Instant origin, read after the producer stamped PRODUCER_FINISHED",
       "reported_no_budget": "client_to_adapter: the adapter's own Instant when it parses the CANCEL frame minus the client's Instant immediately before the send; this is the interval of kernel/RESULTS.md's earlier cancellation rows and not ADR-018's pair. requested_to_finished: CANCELLATION_REQUESTED to PRODUCER_FINISHED, the quiescent instant",
       "underivable_rule": "a trial whose pair is absent or runs backwards, or whose trace dropped records, is not derivable; a case with any such trial has no p50 or p95 (null) and is a miss",
       "trials_per_case": {trials},
       "percentile_method": "nearest rank over the sorted samples (sort and index), raw samples included",
       "mid_stream": {{
         "pair_p50_ms": {mid_p50}, "pair_p95_ms": {mid_p95},
         "pair_min_ms": {mid_min}, "pair_max_ms": {mid_max},
         "pair_underivable_trials": {mid_underivable},
         "pair_samples_ms": {mid_pair_samples},
         "trace_dropped_records": {mid_dropped},
         "requested_to_finished_samples_ms": {mid_quiescent_samples},
         "client_to_adapter_p50_ms": {mid_ca_p50:.3}, "client_to_adapter_p95_ms": {mid_ca_p95:.3},
         "client_to_adapter_samples_ms": {mid_ca_samples},
         "batches_generated_after_cancel_max": {mid_after_max},
         "cancel_to_terminal_p50_ms": {mid_term_p50:.3}, "cancel_to_terminal_p95_ms": {mid_term_p95:.3},
         "batches_after_cancel": {mid_after_samples}
       }},
       "before_first_batch": {{
         "note": "no credit granted, so nothing was ever delivered; the query is running when the CANCEL arrives. This is the case a flag polled between batches cannot serve.",
         "pair_p50_ms": {early_p50}, "pair_p95_ms": {early_p95},
         "pair_min_ms": {early_min}, "pair_max_ms": {early_max},
         "pair_underivable_trials": {early_underivable},
         "pair_samples_ms": {early_pair_samples},
         "trace_dropped_records": {early_dropped},
         "requested_to_finished_samples_ms": {early_quiescent_samples},
         "client_to_adapter_p50_ms": {early_ca_p50:.3}, "client_to_adapter_p95_ms": {early_ca_p95:.3},
         "client_to_adapter_samples_ms": {early_ca_samples},
         "batches_generated_after_cancel_max": {early_after_max},
         "cancel_to_terminal_p50_ms": {early_term_p50:.3}, "cancel_to_terminal_p95_ms": {early_term_p95:.3},
         "batches_after_cancel": {early_after_samples}
       }}
     }},
   ```
   The format arguments from `trials = CANCEL_TRIALS,` to `early_after_samples = json_u64s(&early_after),` are replaced by:
   ```rust
               trials = CANCEL_TRIALS,
               mid_p50 = json_opt(mid_sum.map(|s| s[0])),
               mid_p95 = json_opt(mid_sum.map(|s| s[1])),
               mid_min = json_opt(mid_sum.map(|s| s[2])),
               mid_max = json_opt(mid_sum.map(|s| s[3])),
               mid_underivable = mid_underivable,
               mid_pair_samples = json_opt_f64s(&mid_traced.iter().map(TracedCancel::scored).collect::<Vec<_>>()),
               mid_dropped = json_u64s(&mid_traced.iter().map(|t| t.dropped).collect::<Vec<_>>()),
               mid_quiescent_samples = json_opt_f64s(&mid_traced.iter().map(|t| t.quiescent_ms).collect::<Vec<_>>()),
               mid_ca_p50 = pct(&mid_ca_sorted, 0.50),
               mid_ca_p95 = pct(&mid_ca_sorted, 0.95),
               mid_ca_samples = json_f64s(&mid_client_to_adapter),
               mid_after_max = mid_after.iter().max().unwrap(),
               mid_term_p50 = pct(&sorted(&mid_to_terminal), 0.50),
               mid_term_p95 = pct(&sorted(&mid_to_terminal), 0.95),
               mid_after_samples = json_u64s(&mid_after),
               early_p50 = json_opt(early_sum.map(|s| s[0])),
               early_p95 = json_opt(early_sum.map(|s| s[1])),
               early_min = json_opt(early_sum.map(|s| s[2])),
               early_max = json_opt(early_sum.map(|s| s[3])),
               early_underivable = early_underivable,
               early_pair_samples = json_opt_f64s(&early_traced.iter().map(TracedCancel::scored).collect::<Vec<_>>()),
               early_dropped = json_u64s(&early_traced.iter().map(|t| t.dropped).collect::<Vec<_>>()),
               early_quiescent_samples = json_opt_f64s(&early_traced.iter().map(|t| t.quiescent_ms).collect::<Vec<_>>()),
               early_ca_p50 = pct(&early_ca_sorted, 0.50),
               early_ca_p95 = pct(&early_ca_sorted, 0.95),
               early_ca_samples = json_f64s(&early_client_to_adapter),
               early_after_max = early_after.iter().max().unwrap(),
               early_term_p50 = pct(&sorted(&early_to_terminal), 0.50),
               early_term_p95 = pct(&sorted(&early_to_terminal), 0.95),
               early_after_samples = json_u64s(&early_after),
   ```

   **R8. Replaces the two `if pct(&..._sorted, 0.95) >= 100.0 { misses.push(...) }` blocks** (mid-stream and cancel-before-first). The after-cancel and resident `if`s are unchanged.
   ```rust
       for (case, underivable, sum) in [
           ("mid-stream", mid_underivable, mid_sum),
           ("cancel-before-first", early_underivable, early_sum),
       ] {
           match sum {
               None => misses.push(format!(
                   "{case}: ADR-018's pair not derivable in {underivable} of {CANCEL_TRIALS} trials, so no p95"
               )),
               Some(s) if s[1] >= 100.0 => misses.push(format!(
                   "{case} cancel p95 {:.3} ms >= 100 ms on ADR-018's pair",
                   s[1]
               )),
               Some(_) => {}
           }
       }
   ```

   **R9. Replaces the two `println!`s that begin "cancel mid-stream" and "cancel before first":**
   ```rust
       for (case, underivable, sum, ca, after) in [
           ("cancel mid-stream  ", mid_underivable, mid_sum, &mid_ca_sorted, &mid_after),
           ("cancel before first", early_underivable, early_sum, &early_ca_sorted, &early_after),
       ] {
           match sum {
               Some(s) => println!(
                   "{case} pair p50 {:.3} ms  p95 {:.3} ms  max {:.3} ms  (n={CANCEL_TRIALS}, max batches after cancel {})",
                   s[0],
                   s[1],
                   s[3],
                   after.iter().max().unwrap()
               ),
               None => println!(
                   "{case} pair not derivable in {underivable} of {CANCEL_TRIALS} trials: no p50 or p95"
               ),
           }
           println!(
               "{case} reported, no budget: client to adapter p50 {:.3} ms  p95 {:.3} ms",
               pct(ca, 0.50),
               pct(ca, 0.95)
           );
       }
   ```

   **R10. Replaces the comment "docs/08: cancellation acknowledged < 100 ms, any operation." and the two p95 `assert!`s under it.** The after-cancel and resident `assert!`s are unchanged.
   ```rust
       // docs/08: cancellation < 100 ms, any operation, scored on ADR-018's pair at p95.
       for (case, underivable, sum) in [
           ("mid-stream", mid_underivable, mid_sum),
           ("cancel-before-first-batch", early_underivable, early_sum),
       ] {
           let s = sum.unwrap_or_else(|| {
               panic!("NOT SCORED: {case}: ADR-018's pair not derivable in {underivable} of {CANCEL_TRIALS} trials, so no p95")
           });
           assert!(
               s[1] < 100.0,
               "REGRESSION: {case} cancel p95 {:.3} ms on ADR-018's pair exceeds the docs/08 100 ms budget",
               s[1]
           );
       }
   ```

   **R11. Replaces the string `"all hard gates met; see RESULTS.md for the per-row verdicts"`** in the `write_artifact(...)` call:
   ```rust
           "all hard gates met; no docs/08 row's verdict is given by this run".to_string()
   ```

3. **The notes in `kernel/RESULTS.md`, written out whole.** Each note is inserted between the last row of the named Results table and the `---` rule that follows it, with one blank line before it. No existing line changes. `<date>` is the commit's date by `date -u +%F`, typed from that command's output. Each note is one paragraph line.
   - **N1, after the first section's "## Results" table:**
     ```markdown
     > **Dated note, <date>, on the two cancellation rows above; nothing above this line is changed and no figure is rescored.** Both rows were measured from the client's `Instant` taken immediately before it sent the CANCEL frame to the data-plane adapter's own `Instant` when it parsed that frame, as `kernel/tests/slice_budgets.rs` then computed them. That is not the interval `docs/08` scores now: ADR-018, accepted 2026-08-08, after this section was measured, scores the budget on `cancel_requested` to `cancel_observed` on the producer's clock, and its Consequences rule out rescoring existing measurements and differencing them against later `cancel_observed` figures. These rows are read as figures of that client-to-adapter interval, under the budget line as it stood when they were measured, and not as ADR-018 figures. The harness's cells were re-aimed to ADR-018's pair under `governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md`; figures from the re-aimed cells are recorded in that form, not in this table.
     ```
   - **N2, after the second section's "## Results" table:**
     ```markdown
     > **Dated note, <date>, on the first two rows above, mid-stream with the index in path and before the first batch; nothing above this line is changed and no figure is rescored.** Both were measured by `kernel/tests/indexed_budgets.rs` from the client's `Instant` taken immediately before the CANCEL send to the data-plane adapter's own `Instant` when it parsed the frame. That is not the interval `docs/08` scores now: ADR-018, accepted 2026-08-08, after this section was measured, scores the budget on `cancel_requested` to `cancel_observed` on the producer's clock, and its Consequences rule out rescoring existing measurements. These two rows are read as figures of that client-to-adapter interval and not as ADR-018 figures. The rows for an index build and for the identity uniqueness scan were measured on another interval, and this note does not speak for them.
     ```
   - **N3, after the third section's "## Results against `docs/08`" table:**
     ```markdown
     > **Dated note, <date>, on the rows "Cancellation < 100 ms — mid-stream" and "— before the first batch" above; nothing above this line is changed and no figure is rescored.** Their scope text does not name the interval's two ends. The harness this section names, `kernel/tests/indexed_budgets.rs`, computes both cells, at main when this note was written, as the data-plane adapter's own `Instant` when it parsed the CANCEL frame minus the client's `Instant` taken immediately before the send. This section's tree pin is not a git commit, so that its run computed the same interval is read from the harness and is not proven here. That interval is not the one `docs/08` scores now: ADR-018, accepted 2026-08-08, after this section was measured, scores the budget on `cancel_requested` to `cancel_observed` on the producer's clock, and its Consequences rule out rescoring existing measurements. The other cancellation rows of this table were measured on other intervals, and this note does not speak for them.
     ```
   Each note's quotation is the row label's own text, which the worker checks byte for byte against the table at the dispatch base. A mismatch is I1.
4. **The order.**
   - This form is committed on main first, after the advisor's reading. The advisor rules OP1 and OP3 before dispatch, and a ruling that changes §2 or §6 is entered as an amendment before dispatch.
   - Then the branch `cut/slice-budgets-cancel-cells-on-trace-pair` is cut from main. Commit A carries R1 to R11 and N1 to N3. The worker's runs (§6) are at A.
   - The worker's report goes to the custodian. Then the timed run of record at A (§6).
   - The tester's report goes to the custodian, who files the Results amendment on main (§2 item 6).
   - Then the draft PR and both build gates.
   - A gate correction that changes code after the run voids the run as the run of record (I4). A correction to words only does not.
   - The merge follows the first piece's (`table-max-attribute-bytes-measurement`), at the advisor's pace (the ruling's item 6). After the merge, the owner's-index update of `kernel/README.md` (pointers only) follows as its own commit. It is not in this branch.
5. **Scope.**
   - **Changed:** `kernel/tests/slice_budgets.rs` (R1 to R11 and nothing else); `kernel/RESULTS.md` (N1 to N3, insertions only).
   - **Read and left untouched:** `engine/src/trace.rs`, `engine/src/stream.rs`, `engine/src/cancel.rs`, `kernel/src/lib.rs`, `protocol/data-plane/src/adapter_ws.rs`, `docs/08_Testing.md`, every dependency, `Cargo.toml`, `Cargo.lock`, and every workflow.
   - **Untouched, by name:** everything listed in §1's posture, and every other file.
6. **Where the results are recorded. No verdict is drafted.**
   - In this form, in one amendment headed Results, appended by the custodian on main after the run of record.
     - Its first line says it is post-result.
     - It carries the run log's printed cancellation lines and the artifact's `"cancellation"` object, `"hardware_profile"` and `"canary"` object, each byte-copied by script and marked so, with the sha256 of the log and of the artifact and the commit id A.
     - It also carries: the run's start and end by `date -u`; the hold it ran under; the drive the worktree's target sits on; and each prediction of §5, marked held or not held by the figure that decides it.
   - The logs and the artifact are evidence, not Authority.
   - Nothing is written to `kernel/RESULTS.md` beyond N1 to N3, and no `docs/08` row is added or given a verdict. A verdict goes to the advisor after the measurement, as its own matter, and the advisor says then whether it goes to the human (the ruling's item 6).

## §3. Fixtures, declared before any run

- **One fixture, unchanged and regenerated by the harness:** `target/fixtures/slice-budgets/polygons-100k.parquet`, from `FixtureSpec { features: CLASS_FEATURES, avg_vertices: CLASS_AVG_VERTICES, hole_every: 7, ..Default::default() }`, under the worktree's own target. It is not the 5 GB fixture. Its drive is recorded (§2 item 6) as a disclosure, not as a confound rule.
- The harness prints the fixture's facts (features, vertices, rings, bytes). They are carried in the Results amendment, and a difference from the first section's figures (100,000 features, 10,467,093 vertices, 114,286 rings, 151,812,642 bytes) is reported as such.

## §4. Tests and their mutation, declared before code

- **Which is which.** No test is added, and the one test, `measure_the_slice_against_docs_08`, keeps its name and its `#[ignore]`.
  - Pure recording: the new artifact fields, the prints, the reported intervals and the drop counts. None needs a mutation.
  - Measurement gates: the hard gates of R8 and R10 are budget gates on measured figures, as before, re-aimed to the pair. They are not behaviour tests, and no RECORDED MUTATION comment is written.
  - Disclosed for the gates: OP1's rule (a case whose pair cannot be derived fails by name) is a behaviour of the harness that no mutation observes in this piece. Observing one costs a whole harness run, which is heavy. A candidate, not declared: in `read_traced_cancel`, `trace::PRODUCER_CANCELLED` replaced by a name that is never stamped, predicted to fail with "NOT SCORED: mid-stream: ADR-018's pair not derivable in 30 of 30 trials". A gate that asks for it takes it to the advisor, with its run, under class 4.
- A `verify-mutation` run is not an observation (round 25, item 2).

## §5. Predictions, declared unchanged, invalidators, falsification

- **Predictions.** Each is labelled a prediction, and a wrong one is a result. None has been observed.
  - **P1.** At A, the release build succeeds, and Product CI — Rust builds every test target on its three entries with the ordinary suite's counts unchanged. The run of record completes to its final `assert!`s, with no panic from `start_trace` or `read_traced_cancel`'s bound.
  - **P2** (low confidence, F4). Mid-stream: the pair can be derived in 30 of 30 trials.
  - **P3** (low confidence, F4). Before the first batch: the pair can be derived in 30 of 30 trials.
  - **P4.** Where a case's pair figures exist, its p95 is below 5 ms and its max below 100 ms.
  - **P5.** Every trial's `trace_dropped_records` is 0.
  - **P6.** In every trial where both exist, requested to finished is at least the pair.
  - **P7.** Each case's client-to-adapter p95 is below 5 ms. It is reported only, and compared with no earlier row.
  - **P8.** Batches after cancel are at most 1, and the producer-resident peak is within its bound. Both gates are unchanged.
  - **P9.** The artifact's `hardware_profile` names the machine of the first section's scope (F9).
- **What a result outside them means.** No budget, sample count, percentile rule or verdict rule changes in this piece, whatever the result.
  - **P2 or P3 false:** OP1's rule, as ruled, applies. The case is recorded with its count of trials that cannot be derived, and the result goes to the advisor. No trial is re-run to obtain derivable pairs, and nothing is resampled.
  - **P4 false with p95 at or above 100 ms in a shared-hold run:** under THE MACHINE paragraph it is not recorded as a miss. It goes to the custodian, who re-runs it alone. In a run alone it stands as the harness's recorded miss, and the verdict matter goes to the advisor.
  - **P4 false otherwise:** recorded.
  - **P5 false:** those trials cannot be derived, under OP1's rule.
  - **P6 false:** an engine finding. It goes to the advisor, and no engine change is made here.
  - **P7 to P9 false:** recorded, and taken to the advisor with the Results amendment.
- **Declared unchanged:** every line of `slice_budgets.rs` outside R1 to R11; every other test file byte for byte; every product file.
- **Invalidators.** Each stops the work, and the stop goes to the advisor.
  - **I1:** a symbol, interface or table text of §0 differs at the dispatch base. This covers the trace API and constants; `observed_at`; `batches_after_cancel`; the CANCEL arm's order in `drive`; the stamp in `CancelToken::cancel`; and the notes' row labels.
  - **I2:** the change needs more than §2 item 2's allowance, or reading the pair needs a change to `engine/**`, `protocol/**`, `kernel/src/**`, a dependency, the lockfile, a build flag or CI.
  - **I3:** `start_trace` panics in a run. Some code started a trace.
  - **I4:** the timed run is at a commit other than A, from a tree that is not clean, from a debug build, or with a `Compiling` line in its log. Or code changed after the run of record.
  - **I5:** an edit outside §2 item 5's two files, or to an existing line of `kernel/RESULTS.md`.
  - **I6:** a run reaches its bound. It is stopped and void, and it is not run again under another bound.
  - **I7:** a hold returns 96 to 99. The command is not run another way, and the code and the script's output go to the custodian.
  - **I8:** the run of record's machine was not quiet as §6 declares, by the run facts.
  - **I9:** `read_traced_cancel`'s bound fires in any trial. That is a stall, not a sample.
  - **I10:** F10's branch fact names a branch that changes either file.
- **Falsification:** a trial whose `PRODUCER_CANCELLED` precedes its `CANCELLATION_REQUESTED` (a negative pair `segment_ms` would refuse); a scored figure taken from a trace with dropped records; a p95 printed for a case whose pair could not be derived in some trial.

## §6. Instruments and runs

1. **The instrument:** §2 item 2 inside `measure_the_slice_against_docs_08`. The pair comes from the engine trace (F3). The reported figures come from the client's and the adapter's `Instant`s and from the trace. The canary readings are the harness's own, unchanged, and they are recorded. No threshold is declared on them, and none is added.
2. **The script checks:** `verify-cites`, `verify-quotes` (a floor), `verify-test-claims` and `verify-mutation`. Each is named with the tool's own last-change commit at the head (round 15 (c)).

**On this machine.** THE MACHINE paragraph (F8) applies to every run below and is carried into each brief as written. Every run listed here is inside a shared hold, one call each, with a bound, its start and end by `date -u`, and its exit code logged. The `scripts/plan` checks of item 2 are among these held runs (ADV-2026-12-05-05 item 5). A run at its bound is stopped, void, goes to the advisor, and is not run again under another bound. Every run is from the worktree's root, on a per-worktree target. `CARGO_BUILD_JOBS=8`, `RUST_TEST_THREADS=8` and `CARGO_PROFILE_RELEASE_DEBUG=false` are set for every cargo run, so that the timed run reuses the build.
- **The worker, at A:**
  - **The release build**, once, not timed: `cargo test --release -p spatial-kernel --test slice_budgets --locked --no-run`. Estimate 20 to 50 minutes from a fresh target, bound 90 minutes.
  - `cargo fmt --all -- --check`: a lint, free under the rule.
  - From the root: `node scripts/plan/verify-cites.mjs`, `node scripts/plan/verify-test-claims.mjs` and `node scripts/plan/verify-mutation.mjs`, each under 600 seconds; `node scripts/plan/verify-quotes.mjs` under 900 seconds.
- **The timed run of record, at A, once.** By the tester, after `git status --porcelain` is empty and `git rev-parse HEAD` equals A:
  - Command: `cargo test --release -p spatial-kernel --test slice_budgets --locked -- --ignored --nocapture`.
  - Duration: estimate 4 to 8 minutes. That is the fixture, five opens, 60 cancel trials each with a wait of up to about a second, 7 full streams, 6 selectivity runs, four canary points and the harness's 20-second settle. Bound 30 minutes.
  - Hold (OP3's drafted default): a shared hold, on a machine quiet as ADV-2026-11-20-29 item 2 defines it. No other run of ours runs from its start to its end: no build, gate run, records run or heavy call of the custodian's.
  - Right after the run, the tester copies the run log and `target/slice-evidence/slice-budgets.json` to the folder the brief names, and records each file's sha256 and size in bytes.
- **Number of timed runs: one.** A second run at A is made only in these cases:
  - (i) the first is void under I4, I6 or I8. A 96 to 99 is not a run;
  - (ii) THE MACHINE paragraph sends a timing-sensitive failure seen in a shared run to the custodian, who re-runs it alone, in the custodian's own hold.
  
  Each second run is reported beside the first. No run is made to obtain derivable trials or a different p95.
- **The reviewer** reads the run log, the artifact, the copies' hashes and each script check's log. It does not repeat the timed run, because a second timed run is a second measurement and not a check of the first. A gate that wants one asks the advisor.
- **Where each script check runs.** The branch changes `kernel/tests/slice_budgets.rs`, so Governance CI runs on the pull request (F7).
  - `verify-cites`, `verify-quotes` and `verify-test-claims` run at A on this machine, as above, and again in Governance CI on the pull request. The local runs at A are the checks of record, and the CI runs are read at the head.
  - `verify-mutation` is in no workflow, so its local run at A is its only run.
  - `verify:plan`, the queue and site drift checks, `moved-map`, `forms-layout` and the scripts' `node --test` run in Governance CI on the pull request, and on main at this form's commit and at the Results amendment's commit. They are not run locally.
- **On GitHub:** Product CI — Rust's three entries at the head (build of every test target, ordinary suite, ignored list naming `measure_the_slice_against_docs_08`), and `rust-fmt.yml`.
- **Not run:** the app, a port, an e2e suite, `kernel/tests/indexed_budgets.rs`, a local `cargo test --workspace`, or any timed run beyond the one declared.

## §7. Declared values and ceilings

- **One new constant:** `TRACE_POLL` = 1 s, the sleep between checks of the wait for `PRODUCER_FINISHED`, bounded by the existing `RECV_DEADLINE` = 60 s (ADR-010 rule 6, declared at its site with the quantity it bounds). `CANCEL_TRIALS` stays 30, and every other constant is unchanged.
- **Size budget:** at most 450 changed lines, insertions plus deletions, over at most 2 files (`kernel/tests/slice_budgets.rs` and `kernel/RESULTS.md`).
  - Counting: `git diff --numstat <merge-base>...<head> -- . ':!governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md' ':!governance/PLAN.yaml' ':!governance/CUSTODIAN-QUEUE.*' ':!site/**' ':!state/**'`, at a named commit, with the merge base read as `git merge-base origin/main <head>`.
  - An overrun is class 8, and this line is never edited to match.
- **Estimate:**
  - `slice_budgets.rs` about 236 added and 109 removed (R3 about 84; R7 about 68 added and 43 removed; the rest across R1, R2, R4 to R6 and R8 to R11);
  - `kernel/RESULTS.md` 6 added and 0 removed;
  - about 351 in all;
  - this form about 330 lines.
- **Bounds:** the release build 90 minutes; the timed run 30 minutes; `verify-quotes` 900 seconds; each other script check 600 seconds; each trial's wait `RECV_DEADLINE`.

## §8. Block-on-sight

1. Any change to `engine/**` (`engine/src/trace.rs` among it), `protocol/**`, `kernel/src/**`, `docs/08_Testing.md`, an ADR, a dependency, `Cargo.toml`, `Cargo.lock`, a build flag or a workflow.
2. A change to the budget, `CANCEL_TRIALS`, `pct`, the percentile carried, or the after-cancel or resident gates. Also a scored figure taken from anything but ADR-018's pair, or from a trace with dropped records.
3. A p50 or p95 printed or written for a case whose pair could not be derived in some trial, other than as OP1 is ruled.
4. Any comparison, ratio or difference between a figure of this run and an earlier section's, CANCEL-RESCORE's or another session's.
5. A `docs/08` row, a verdict on one, or a performance claim, in the code, the notes, the Results amendment or the PR body.
6. An edit to an existing line of `kernel/RESULTS.md`, or a note other than N1 to N3, or one that differs from its text other than by `<date>`.
7. A new product export, accessor, option, callback or test-only hook.
8. Round 25, item 2, by name:
   - a §7 overrun not recorded as class 8, or §7 edited;
   - a scope addition not recorded as class 9, or any code of it before the amendment that declares it;
   - a record that calls a `verify-mutation` run an observation;
   - a test-text span on an unmerged branch pinned by hash at a branch commit, or named without its commit id.
9. A timed run reported as valid that is void under I4, I6 or I8, or more timed runs than §6 declares.
10. A run past its bound reported as valid. Any run of §6, the script checks among them, outside a shared hold.
11. Record form:
    - a line cite into `governance/DECISIONS-PENDING.md`;
    - a hash reference at a branch commit;
    - a bare self-line;
    - a pin read as current;
    - reproduced text without its reference and hash;
    - quotation marks around text that is not byte-identical to its named source;
    - a correction round without its superseded index;
    - a post-result amendment whose first line does not say so.
12. A squash or rebase merge.

## §9. Gates

- **Architect:**
  - §0's facts against the code at the head's merge base;
  - ADR-018 items 1 to 3, the clarification under item 6, and the Consequences against §2 and N1 to N3, with item 1's reading of the reported figure (§1's note);
  - `docs/08`'s cancellation line, and F9's reading of the reference hardware;
  - ADR-010 rule 6 for `TRACE_POLL`;
  - docs/01 and docs/02, and the caller rule: nothing added to product code;
  - ADR-006: no operation and no class;
  - the posture, with the gate's three sentences;
  - §8, item by item.
- **Reviewer:**
  - the full diff, `origin/main...HEAD`, against R1 to R11 and N1 to N3 byte for byte, apart from rustfmt;
  - the run facts of the timed run (I4, I8) and the copies' hashes;
  - the Results amendment's byte-copies against the log and the artifact;
  - §7 recounted;
  - the script checks' logs;
  - the CI logs at the head.
- **Suites, green before either gate:** §6's worker runs at A, the timed run's report, and Governance CI and Product CI — Rust at the head.
- **Operator:** none. Nothing an operator can see changes.
- **Where and in what order:** §2 item 4. A worker pushes in a call of its own, and a stop pushes the branch as it stands. The merge request asks for a merge commit and names the base.

## §10. Amendments (opens empty, append-only; classes 1 to 9; each correction round ends with a superseded index)
````

**Open points carried by the draft** (each goes to the custodian as a question, with no decision made here):
- **OP1, the rule for a trial whose pair cannot be derived.** This blocks dispatch, because the code embodies the rule. The drafted default is in R3, R6, R8 and R10: a case with any such trial gets no p50 or p95 and is a miss by name, and n stays 30. The alternatives are:
  - (b) score the trials that can be derived and report the count. This lowers the effective n and leans toward exits that stamp;
  - (c) resample until 30 trials can be derived. That amounts to choosing samples.
  
  The question touches the verdict rule, so it is the advisor's. F4 explains why P2 and P3 carry low confidence.
- **OP2, notes on the rows that use other intervals.** This blocks nothing. They are the index-build, identity-scan, scan-phase and grid rows (canceller to the worker's return) and the fifth section's stream-at-scale row (to the consumer's next return). The drafted default notes only the six client-to-adapter rows, as the node and Fable's item 2 name them. N2 and N3 say that they do not speak for the other rows.
- **OP3, the hold for the timed run of record.** This blocks the run, not the draft. The drafted default is a shared hold by the tester, on a machine quiet of our runs as ADV-2026-11-20-29 item 2 defines it. The alternative is the custodian's own exclusive hold (Fable's note (a), which is advice). F9's question, whether a shared machine is a reference profile, belongs to the later verdict matter.

## Files read (all under D:/wt/read-1205h, at d96e5406)

- Whole:
  - `state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-07-...-prepared-only.md`
  - `state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-05-...-then-the-closing-amendment.md`
  - `state/directives/2026-10-04-fable-advice-round-52.md`
  - `state/directives/2026-10-06-machine-script-adopted.md`
  - `state/directives/2026-10-06-interim-machine-rule.md`
  - `state/directives/2026-10-06-machine-script-version-three-ruling.md`
  - `docs/08_Testing.md`
  - `docs/PREREGISTRATION-TEMPLATE.md`
  - `.claude/agents/architect.md`
  - `governance/forms/kernel/TIMING-ASSERTIONS-UNDER-CONTENTION-PREREGISTRATION.md`
  - `governance/forms/kernel/CANCEL-RESCORE-PREREGISTRATION.md`
  - `governance/forms/frontends/TABLE-MAX-ATTRIBUTE-BYTES-MEASUREMENT-PREREGISTRATION.md`
  - `kernel/tests/slice_budgets.rs`
  - `engine/src/trace.rs`
  - `.github/workflows/product-ci-rust.yml`
- In part:
  - `kernel/README.md` and `engine/README.md`, their Owner's index sections whole;
  - `docs/adr/ADR-018-what-cancellation-acknowledged-means.md`, read whole earlier, and re-read from item 1 through the Consequences;
  - `governance/PLAN.yaml`: the nodes `slice-budgets-cancel-cells-on-trace-pair` and `timing-assertions-under-contention`;
  - `state/cut-archive/DECISIONS-PENDING-2026-10-20.md`: the round 52 RULED block;
  - `governance/forms/engine/STREAM-CANCEL-RETURNS-LEFT-UNMARKED-PREREGISTRATION.md`: its OPEN-2 part;
  - `engine/src/stream.rs`: the producer closure around `PRODUCER_FINISHED`, the stamp sites, the `tx.send` arm, and a search;
  - `engine/src/cancel.rs`, `engine/src/lib.rs` and `kernel/tests/indexed_budgets.rs`: by search;
  - `kernel/src/lib.rs`: `EngineCancel` and `EngineSource`'s drop;
  - `protocol/data-plane/src/adapter_ws.rs`: `drive`, read in part and by search;
  - `kernel/tests/skp_admission.rs`: its header, imports and the cancel test;
  - `kernel/tests/first_batch_factorial.rs`, `kernel/tests/scale_pass.rs` and `engine/tests/slice.rs`: their cancellation tests;
  - `kernel/RESULTS.md`: the three Results tables, the headings, the first section's scope, the tail, and searches;
  - `state/consults/2026-10-04-timing-assertions-under-contention-reproduction.md`: by search;
  - `governance/AUTONOMY.md`: the §21 headings and §37;
  - `governance/RELEASE-0.1.md`: the Windows-only item;
  - `governance/PUBLIC-AUDIENCE-AUDIT.md`: the hardware line;
  - `.github/workflows/governance-ci.yml`: its header, triggers and `plan` job;
  - `.github/workflows/rust-fmt.yml`: its triggers;
  - `state/directives`: searched for "quiet machine" and "exclusive hold", with the K7 rulings' matching lines read.
- Not read: `scripts/plan/forms-layout.mjs`. The form's path follows the existing `governance/forms/kernel/` forms and Governance CI's step name. Also not read: `dco.yml`, `exposure-scan.yml` and `ported-notices.yml`.

REPORT PATH: state/drafts/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-form-lead-data-draft.md

No call was refused.
