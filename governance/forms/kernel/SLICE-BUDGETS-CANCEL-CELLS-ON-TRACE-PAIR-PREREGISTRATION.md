# kernel: the slice harness's cancellation cells scored on ADR-018's pair, read from the engine trace, with the client-to-adapter interval kept as a reported figure and the earlier rows noted, not rescored; full form, both gates

*File: `governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md`. PLAN node `slice-budgets-cancel-cells-on-trace-pair`, lane `kernel-protocol`.*
*Drafted by lead-data (claude-opus-5-5) on the custodian's brief, by reading only, in a detached checkout at main d96e5406b12e89dc2060c18a13095db238c39b61. The advisor read the draft (ADV-2026-12-05-10). Lead-data revised it, by reading only, in a detached checkout at main ae22a9e80d7100785d0feb2984ace95ff1b4ba16. The custodian commits it as its own commit on main, before any code, and sets the node's `gate` to this path. Then the architect and the reviewer gate it. No build and no run come before both gates have closed.*
*Append-only once committed. Self-references are by section, amendment and item, never by line. An amendment made after any outcome has been seen says so in its first line.*

**Revision 1, before commit, by the advisor's ruling ADV-2026-12-05-10** (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-10-the-slice-budgets-draft-read-op1-not-scored-kept-apart-from-missed-op3-the-custodians-exclusive-hold-both-form-gates.md`). It was made under the human's delegation of 2026-11-13 and is not the human's words. Its item 1 asks this header to record each change. In paraphrase, by the ruling's item:
- **Item 2 (OP1: the drafted rule, and its name).** A case with any trial whose pair is not derivable is not scored. It is kept apart from a missed budget in the code and in the artifact, and the run still fails by name, as NOT SCORED.
  - Changed: R6's comment; R7's `"underivable_rule"` string; R8 (such a case goes into `not_scored`, never into `misses`); R10 (only scored cases are asserted); and R11 (the string handed to `write_artifact` puts NOT SCORED apart from REGRESSION).
  - New: R12, which fails the run by name as NOT SCORED after every other hard gate.
  - Following: §1, §2 items 1 and 6, §4, §5 and §8 item 3.
- **Item 3 (OP3).** The timed run of record is the custodian's own, in its exclusive hold, not a tester's. §6 names its affinity and job settings and where their rule is written (F8).
  - §6's second case for a second run, a timing-sensitive failure re-run alone, falls away. P4 and I8 follow.
  - The release build and the script checks stay in shared holds. Before the build, D:'s free space is read against its floor.
  - Following: §2 item 4, §8 items 9 and 10, and §9. Nothing is added to the machine's rules.
- **Item 4 (OP2, as drafted).** F5 and §2 item 3 say that the node's closing record lists the other rows of F5 as left without a note.
- **Item 5 (the notes).**
  - N1's clause on differencing ends where N2's and N3's end.
  - Each note gains the ruling's one sentence, in the place the ruling names.
  - §1's line on comparisons follows the same reading of ADR-018's Consequences. That last change is the drafter's, for the gates.
- **Item 6.**
  - F11 is new: the workspace's release profile, and the one environment override of it.
  - F8 says what AUTONOMY §37's heading covers. §9 asks the architect whether §37 reaches `TRACE_POLL`, with R3-alt ready.
  - §2 item 4's report after the timed run is the custodian's run facts.
- **§7.** The estimates are updated. The budget line is not edited.

**Authority.** The advisor's ruling ADV-2026-12-05-07 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-07-the-table-ceiling-measurement-goes-next-s3-full-form-both-gates-slice-budgets-placed-behind-it-prepared-only.md`), item 6, made under the human's delegation of 2026-11-13. It is not the human's words. Item 6's four sub-points, verbatim, byte-copied from that file:

```text
   - Its record says it is never queued until the human places it. That is of 2026-10-04; placements are delegated since 2026-11-13. I place it, and I name it to the human in the digest so that they can overturn it.
   - For now it is prepared only: the form may be drafted, by reading, when a place is free. No build and no run before I have read the draft.
   - The draft says, from the record and `docs/08`: what the reference hardware is; how many timed runs it needs, how long each is, and which kind of hold each takes under the machine's rule; that the piece reads `engine/src/trace.rs` and does not change it; how the existing rows of `kernel/RESULTS.md` are noted and not rescored.
   - A verdict on a `docs/08` row is not part of this piece. It comes to me after the measurement, as its own matter, and I say then whether it goes to the human.
```

The advisor's ruling ADV-2026-12-05-10 (path above, under the same delegation, not the human's words) read the draft. It ruled OP1, OP2 and OP3 and asked for the changes this text carries (the header's Revision 1). Its item 7 keeps ADV-2026-12-05-07 item 6 in force. In paraphrase: the merge follows the table piece's, at the advisor's pace; a `docs/08` verdict is not part of this piece; and a result that leaves a case not scored goes to the advisor with the Results amendment.

Where this form carries out each sub-point:
- the reference hardware: §0 F9 and §6;
- the timed runs, their durations and their holds: §6, with the exclusive hold of ADV-2026-12-05-10 item 3;
- reading `engine/src/trace.rs` without changing it: §0 F3, §2 item 5 and §8 item 1;
- the notes: §2 item 3.

Items 2 to 5 of ADV-2026-12-05-07 belong to another piece, and this form uses them only as a model.

**Origin.** Round 52, item 4, which chose option (1) for OPEN-4 of `governance/forms/kernel/TIMING-ASSERTIONS-UNDER-CONTENTION-PREREGISTRATION.md` (its Amendment 1, the OPEN-4 row). Fable's round-52 advice, item 2 (`state/directives/2026-10-04-fable-advice-round-52.md`), is advice, not a ruling. In paraphrase: say how the existing "met" rows are to be read, with a dated note beside them and no rescoring.

**Class.** Full form, both gates (ADV-2026-12-05-07 item 6). The piece re-aims a `docs/08` measurement under ADR-018, so §21a's full gating applies (`governance/AUTONOMY.md` §21a). Its test file alone also passes §21c's 150 lines. No five-line form is committed (round 25, item 2 (e)).

**Reuse index** (the custodian's line, carried byte for byte): No prior art recorded for "a benchmark harness that scores cancellation latency on the engine trace pair, cancel requested to the producer's cancel observed, keeping the client-to-adapter interval as a reported figure". Research it before planning an implementation.

## §0. Disclosure

- Reasoned from the code at d96e5406, with the revision's reads at ae22a9e8. Nothing was built or run for this form. Each cite is by file and section, symbol or test name. If the dispatch base differs, the tree at the dispatch base is authoritative, and I1 checks it.
- **F1. The cells and the interval they score.** `kernel/tests/slice_budgets.rs` holds one test, `measure_the_slice_against_docs_08`. It is `#[ignore]`d, refuses a debug build (`refuse_debug`) and runs on `#[tokio::test(flavor = "multi_thread", worker_threads = 4)]`.
  - Case 1 (mid-stream): connect, START, grant 100,000, drain two batches, take `sent_at = Instant::now()`, send CANCEL, drain to the terminal.
  - Case 2 (before the first batch): START with no credit, sleep 50 ms, `sent_at`, CANCEL, drain.
  - Each case scores `observed.duration_since(sent_at)`. `observed` is the registry's `observed_at()`. The adapter's reader task stamps it in its CANCEL arm as `state.observe_cancel(Instant::now())`, just before `source_cancel.cancel()` (`protocol/data-plane/src/adapter_ws.rs`, `drive`).
  - So the scored interval runs from the client's instant before the send to the adapter's instant when it parses the frame. Each case also keeps `to_terminal` (from `sent_at` to the terminal frame) and `batches_after_cancel`.
  - Declared constants: `CANCEL_TRIALS` = 30 per case, `RECV_DEADLINE` = 60 s. `pct` is nearest rank.
  - The hard gates (`misses`, then `assert!`) are p95 < 100 ms for each case, at most one batch after cancel, and the producer-resident peak within its bound.
  - The string handed to `write_artifact` becomes the artifact's `"verdict_note"`. When `misses` is not empty, it puts the misses behind the words "REGRESSION - hard gates missed" (verbatim, byte-copied from the `format!` in that call).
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
  - Phase R evidence (`state/consults/2026-10-04-timing-assertions-under-contention-reproduction.md`, R-3 and R-4) read the trace immediately, with no wait for the producer. `PRODUCER_CANCELLED` was present in 18 of 20 alone and in 1 of 20 under load. Present stamps were microseconds after the request. That was a different instrument, read early, so the figures are a prior and not a prediction of this piece.
- **F5. The rows of `kernel/RESULTS.md` that score the cancellation budget, and their intervals.**
  - Client pre-send to adapter receipt, the rows this piece notes:
    - the first section ("# `docs/08` budget results — first `engine/` slice"), its "## Results" table: the two rows on "Cancellation acknowledged < 100 ms", mid-stream and before the first batch, "met", n 30, measured 2026-08-05 with this harness. The mid-stream row's scope text says the adapter's stamp is "Producer-side";
    - the second section ("# Second section — 2026-08-05, the index-in-path pass over pieces 1–4a"), its "## Results" table: "Cancellation < 100 ms — mid-stream, index in path" and "— before the first batch", both "met", from `kernel/tests/indexed_budgets.rs`;
    - the third section ("# Third section — 2026-08-06, the ScanOnly / reused-connection / cancellable-phases cut"), its "## Results against `docs/08`" table: "Cancellation < 100 ms — mid-stream" and "— before the first batch", both "met". Their scope text does not name the two ends. The harness the section names, `kernel/tests/indexed_budgets.rs`, computes both, at main, as adapter receipt minus `sent_at`. The section's tree pin is a combined hash, not a git commit.
  - Other intervals, left without a note (OP2, as ruled by ADV-2026-12-05-10 item 4; the node's closing record lists them as left without a note):
    - second and third sections: the index-build, identity-scan, scan-phase and grid-population rows, from the canceller's instant before `cancel()` to the worker's return;
    - fifth section: the stream-at-scale row (`cancel()` to the consumer's next return) and the publish A6 row (to `boundary::execute` returning, which ADR-018's Consequences already address);
    - sixth section C1 to C4, and the seventh and ninth sections' re-assertions: ADR-018's pair itself.
  - All three noted sections were measured before ADR-018's acceptance on 2026-08-08. In each, the Results table is followed by a blank line and a `---` rule. The verdict cell of each noted row reads `**met**`.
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
- **F8. The machine's rule.**
  - THE MACHINE paragraph of the human's fourth direction of 2026-10-06 (`state/directives/2026-10-06-machine-script-adopted.md`, item 3). In paraphrase:
    - heavy means more than two cores for more than about three minutes, or any timed measurement;
    - every heavy command an agent runs goes inside a shared hold;
    - an agent never takes an exclusive hold;
    - exit codes 96 to 99 belong to the script;
    - a timing-sensitive failure seen in a shared run is not recorded as a failure; it goes to the custodian, who re-runs it alone.
  - **The standing paragraph numbered (0)**, in `governance/AUTONOMY.md` (Part B of the standing items, item 2), rests on item 2 of that direction. It says a timed measurement uses an exclusive hold and that exclusive holds are the custodian's alone. Three sub-line spans, each verbatim and byte-copied from that item's block:
    ```text
    CARGO_BUILD_JOBS=8 and RUST_TEST_THREADS=8 in shared runs
    ```
    ```text
    exclusive holds are the custodian's alone, ADOPTED 2026-10-06T22:09Z when check 4 passed inside a booking (a timed measurement, or a timing-sensitive re-run, uses hold exclusive with -NotQuietMinutes and -MaxWaitMinutes below the Bash call timeout; over 30 minutes, book at least an hour ahead; a 96 naming another heavy run is retried when status shows none)
    ```
    ```text
    the session pin to cores 0 to 7 stays, set again after each restart (affinity 0xFF, read back)
    ```
    Fable's note (a) in the direction's file, which is advice, says of the exclusive hold, verbatim: "Drop the two job settings there." Its note (c), also advice, is the source of the session pin.
  - ADV-2026-12-05-05, item 5, puts the `scripts/plan` checks a form names inside shared holds, each with a bound and its exit code logged.
  - **D:'s floor.** The human's message of 2026-11-29 (`state/directives/2026-11-29-the-humans-message-room-on-drive-d-sizes-rebuildable-output-removed-to-60-gb-free-a-30-gb-floor-a-consult-on-one-shared-build-folder.md`), item 4, verbatim: "From now on D: has a floor of 30 GB, kept by removing rebuildable output. Under it, no new build starts."
  - **AUTONOMY §37.**
    - Its heading opens, verbatim: "Wait loops, background shells and the closing checklist (the human, 2026-10-29;".
    - Its rule, verbatim, byte-copied from the section's block:
      ```text
      Standing, for every agent's briefs: a wait loop sleeps at least one second per turn and carries a hard timeout that ends it; a background shell left running when its piece closes is killed at the piece's closing record, and the closing checklist says so.
      ```
    - The rule is addressed to agents' briefs. Whether it reaches a wait loop inside a harness's own code is §9's question Q-A1 for the architect.
- **F9. The reference hardware.** `docs/08_Testing.md`, Performance budgets, verbatim, byte-copied: "Budgets are tested on fixed reference hardware profiles so numbers are comparable across commits." `docs/08` names no profile. Its note of 2026-08-06 says CI is not one, and that the harnesses are run by an operator.
  - `CLAUDE.md`'s Environment names the software profile: Windows 10 Pro 22H2, MSVC, WebView2.
  - The first section's scope names the machine its figures came from: Intel Core i9-9980HK, 8 cores and 16 threads, 63.7 GiB of RAM, Windows 10 Pro 22H2 build 19045.
  - The harness writes `hardware_profile()` into its artifact.
  - Whether this machine is that one, and whether a shared machine counts as a fixed reference profile for a `docs/08` verdict, cannot be told by reading. `governance/forms/scripts/GUARDIAN-PARITY-GIT-TIMEOUT-UNDER-LOAD-PREREGISTRATION.md` reads a shared machine as not a reference profile. That reading belongs to the verdict matter (§2 item 6), not to this piece.
- **F10. The custodian's branch fact** (the custodian's, not read by the drafter). At this form's commit, the custodian records which branches with a commit main lacks change `kernel/tests/slice_budgets.rs` or `kernel/RESULTS.md`. Any such branch is I10 before dispatch.
- **F11. The release profile and its one override.**
  - The workspace's `Cargo.toml` sets `debug = true` under `[profile.release]`, and `debug = false` under `[profile.release.package."*"]` for dependencies.
  - Every cargo run of §6 sets `CARGO_PROFILE_RELEASE_DEBUG=false` in its environment. This overrides the release profile's `debug` key for that build, so the workspace's crates build without debug info. That is the drafter's reading of cargo's documented precedence (configuration, environment variables among it, over the manifest's profile), not tested here.
  - No file changes.
  - The harness's artifact already names the setting. Verbatim, byte-copied from `write_artifact`'s format string in `kernel/tests/slice_budgets.rs`: "built with CARGO_PROFILE_RELEASE_DEBUG=false to fit this machine's free disk; debug info does not affect codegen and debug_assertions is off either way".
  - The first section of `kernel/RESULTS.md` names the same setting in its Build profile row and in its build commands.
  - §1's "every build flag" in the posture is read with this override disclosed: the flags in the tree are untouched, and the one environment override is the existing practice named here.

## §1. May and may not claim

- **The question, in one sentence.** On this harness's two declared cases, 30 trials each, through the data plane in one release process, what are p50, p95 and the max of ADR-018's pair, read from one engine trace per trial (from `CANCELLATION_REQUESTED` to `PRODUCER_CANCELLED`), and in how many trials can the pair not be derived? The client-to-adapter interval and the quiescent interval are reported beside it, each with no budget.
- **May claim**, from the custodian's run of record at commit A (§2 item 4, §6), on the machine whose hardware string the artifact records:
  1. Each case's pair figures as the artifact records them: p50, p95, min and max, or `null` for a case not scored under OP1's rule. Also the count of trials that cannot be derived, the per-trial samples and the trace drop counts.
  2. Each case's reported figures, each named by its own two instants: client to adapter, and requested to `PRODUCER_FINISHED`.
  3. That the harness's own hard gates did or did not hold at A, and which case, if any, was not scored, as its log and the artifact's `"verdict_note"` show.
- **May not claim:**
  - a verdict on any `docs/08` row. That goes to the advisor after the measurement, as its own matter (ADV-2026-12-05-07 item 6);
  - that a case not scored missed the budget, regressed, or met it. It has no p95 and so no verdict (ADV-2026-12-05-10 item 2);
  - that the shared machine is a fixed reference hardware profile (F9);
  - any comparison or difference with a figure of another session, another section, CANCEL-RESCORE or the earlier rows. The harness's within-session rule forbids it (the artifact's `comparison_scope`), and ADR-018's Consequences rule out rescoring existing measurements;
  - that the client-to-adapter figure is an ADR-018 interval, or that the requested-to-finished figure has a budget;
  - anything about the streaming, memory, selectivity or open cells, whose code is unchanged and which are not re-aimed here;
  - any figure for macOS or Linux;
  - that a trial whose pair cannot be derived was cancelled late. It shows only that the producer left through an exit that does not stamp, or that the trace dropped records.
- **Note for the architect** (not this form's decision). ADR-018 item 1 requires every cancellation figure to name its pair of instants. The reported client-to-adapter figure names its own two instants, which are not ADR-018's, and says so. Whether item 1 admits such a figure as a reported one is the gate's reading. The node's record keeps it, by round 52, item 4.
- **Posture, listed so that the gates can read it.** The three posture sentences are each gate's own, not this form's. Untouched:
  - `engine/**`, `engine/src/trace.rs` among it; `protocol/**`; `kernel/src/**`; every other test file;
  - the wire and every SKP message;
  - `docs/08_Testing.md`, ADR-018 and every ADR;
  - every dependency, `Cargo.toml` (its release profile among it), `Cargo.lock`, every build flag in the tree and every workflow. The one environment override the runs set is F11's;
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
   - A case with any trial whose pair is not derivable is not scored (OP1, as ruled, ADV-2026-12-05-10 item 2):
     - it has no p50 and no p95, n stays 30, no trial is run again and nothing is resampled;
     - it goes into `not_scored`, never into `misses` (R8);
     - the artifact's `"verdict_note"` names it under NOT SCORED, apart from REGRESSION (R11);
     - the run fails by name as NOT SCORED, after every other hard gate (R10, R12).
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

   **R3-alt, held for §9's question Q-A1 and not part of commit A unless an amendment before dispatch takes it.** If the architect's form gate reads AUTONOMY §37 as not reaching a harness's own poll, the three doc lines above `const TRACE_POLL` in R3 are replaced by these four. The constant and its value are unchanged.
   ```rust
   /// The wait for a trial's `PRODUCER_FINISHED` checks once, then once a second, up to
   /// `RECV_DEADLINE`. The wait lies outside every figure: the pair and the quiescent interval are
   /// read from the trace's own stamps, so the poll's period moves no figure and adds at most about
   /// a second to a trial; past `RECV_DEADLINE` the run fails and names the wait.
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
       // derivable gets no p50 and no p95 (OP1 of this harness's form, as ruled): it is not scored,
       // which is neither a missed budget nor a regression, and it is kept out of `misses`.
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
       "underivable_rule": "a trial whose pair is absent or runs backwards, or whose trace dropped records, is not derivable; a case with any such trial has no p50 or p95 (null) and is not scored: it has no verdict and is neither a missed budget nor a regression; verdict_note names it under NOT SCORED, apart from REGRESSION, and the run fails by name as NOT SCORED",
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
       // A case with no derivable pair is not scored: no p95, so no verdict (ADR-018's clarification
       // under item 6 makes a failed p95 MISSED). It goes into `not_scored`, never into `misses`.
       let mut not_scored: Vec<String> = Vec::new();
       for (case, underivable, sum) in [
           ("mid-stream", mid_underivable, mid_sum),
           ("cancel-before-first", early_underivable, early_sum),
       ] {
           match sum {
               None => not_scored.push(format!(
                   "{case}: ADR-018's pair not derivable in {underivable} of {CANCEL_TRIALS} trials, so no p50 or p95"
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
       // docs/08: cancellation < 100 ms, any operation, scored on ADR-018's pair at p95. A case that
       // is not scored has no p95 and is not asserted here; it fails by name below, after the other
       // hard gates, as NOT SCORED.
       for (case, sum) in [
           ("mid-stream", mid_sum),
           ("cancel-before-first-batch", early_sum),
       ] {
           if let Some(s) = sum {
               assert!(
                   s[1] < 100.0,
                   "REGRESSION: {case} cancel p95 {:.3} ms on ADR-018's pair exceeds the docs/08 100 ms budget",
                   s[1]
               );
           }
       }
   ```

   **R11. Replaces the whole statement that calls `write_artifact` after the `misses` blocks,** from `write_artifact(&if misses.is_empty() {` to its closing `});`:
   ```rust
       // The artifact keeps the two apart: a missed hard gate under REGRESSION, a case with no p95
       // under NOT SCORED, which is not a missed budget and not a regression.
       let mut verdict_parts: Vec<String> = Vec::new();
       if !misses.is_empty() {
           verdict_parts.push(format!("REGRESSION - hard gates missed: {}", misses.join("; ")));
       }
       if !not_scored.is_empty() {
           verdict_parts.push(format!(
               "NOT SCORED - no p50 or p95, not a missed budget and not a regression: {}",
               not_scored.join("; ")
           ));
       }
       write_artifact(&if verdict_parts.is_empty() {
           "all hard gates met; no docs/08 row's verdict is given by this run".to_string()
       } else {
           verdict_parts.join(" | ")
       });
   ```

   **R12. New, inserted after the producer-resident `assert!` (the test's last statement) and before the test function's closing brace:**
   ```rust

       // Not scored is not missed: a case with no derivable pair has no p95 and so no verdict. The
       // run still fails, by name and after every hard gate above, so that a green run is never read
       // as a budget met (OP1 of this harness's form, as ruled).
       assert!(
           not_scored.is_empty(),
           "NOT SCORED - not a missed budget: {}",
           not_scored.join("; ")
       );
   ```

3. **The notes in `kernel/RESULTS.md`, written out whole.** Each note is inserted between the last row of the named Results table and the `---` rule that follows it, with one blank line before it. No existing line changes. `<date>` is the commit's date by `date -u +%F`, typed from that command's output. Each note is one paragraph line.
   - **N1, after the first section's "## Results" table:**
     ```markdown
     > **Dated note, <date>, on the two cancellation rows above; nothing above this line is changed and no figure is rescored.** Both rows were measured from the client's `Instant` taken immediately before it sent the CANCEL frame to the data-plane adapter's own `Instant` when it parsed that frame, as `kernel/tests/slice_budgets.rs` then computed them. That is not the interval `docs/08` scores now: ADR-018, accepted 2026-08-08, after this section was measured, scores the budget on `cancel_requested` to `cancel_observed` on the producer's clock, and its Consequences rule out rescoring existing measurements. These rows are read as figures of that client-to-adapter interval, under the budget line as it stood when they were measured, and not as ADR-018 figures. Their "met" is a verdict on that interval; these rows give no verdict on the budget as ADR-018 scores it. The harness's cells were re-aimed to ADR-018's pair under `governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md`; figures from the re-aimed cells are recorded in that form, not in this table.
     ```
   - **N2, after the second section's "## Results" table:**
     ```markdown
     > **Dated note, <date>, on the first two rows above, mid-stream with the index in path and before the first batch; nothing above this line is changed and no figure is rescored.** Both were measured by `kernel/tests/indexed_budgets.rs` from the client's `Instant` taken immediately before the CANCEL send to the data-plane adapter's own `Instant` when it parsed the frame. That is not the interval `docs/08` scores now: ADR-018, accepted 2026-08-08, after this section was measured, scores the budget on `cancel_requested` to `cancel_observed` on the producer's clock, and its Consequences rule out rescoring existing measurements. These two rows are read as figures of that client-to-adapter interval and not as ADR-018 figures. Their "met" is a verdict on that interval; these rows give no verdict on the budget as ADR-018 scores it. The rows for an index build and for the identity uniqueness scan were measured on another interval, and this note does not speak for them.
     ```
   - **N3, after the third section's "## Results against `docs/08`" table:**
     ```markdown
     > **Dated note, <date>, on the rows "Cancellation < 100 ms — mid-stream" and "— before the first batch" above; nothing above this line is changed and no figure is rescored.** Their scope text does not name the interval's two ends. The harness this section names, `kernel/tests/indexed_budgets.rs`, computes both cells, at main when this note was written, as the data-plane adapter's own `Instant` when it parsed the CANCEL frame minus the client's `Instant` taken immediately before the send. This section's tree pin is not a git commit, so that its run computed the same interval is read from the harness and is not proven here. That interval is not the one `docs/08` scores now: ADR-018, accepted 2026-08-08, after this section was measured, scores the budget on `cancel_requested` to `cancel_observed` on the producer's clock, and its Consequences rule out rescoring existing measurements. Their "met" is a verdict on that interval; these rows give no verdict on the budget as ADR-018 scores it. The other cancellation rows of this table were measured on other intervals, and this note does not speak for them.
     ```
   - Each quotation in a note, a row label (N3) or the word met (N1 to N3), is the table's own text, inside the bold marks of the label or of the `**met**` cell. The sentence on "met" in each note is ADV-2026-12-05-10 item 5's, byte-copied from its fenced block. The worker checks each quotation byte for byte against the table at the dispatch base, and the form gates compare them. A mismatch is I1.
   - OP2, as ruled (ADV-2026-12-05-10 item 4): the notes cover these six rows. The other rows of F5 stay as they are, and the node's closing record lists them as left without a note.
4. **The order.**
   - This form, with the changes of ADV-2026-12-05-10 (the header's Revision 1), is committed on main as its own commit, before any code. Then the architect's and the reviewer's form gates follow. No build and no run come before both have closed. A gate correction that changes §2 or §6 is entered as an amendment before dispatch. That includes taking R3-alt on Q-A1.
   - Then the branch `cut/slice-budgets-cancel-cells-on-trace-pair` is cut from main. Commit A carries R1 to R12 and N1 to N3. The worker's runs (§6) are at A.
   - The worker's report goes to the custodian. Then the custodian makes the timed run of record at A, in its exclusive hold (§6).
   - The custodian records its run facts of that run: the log, the artifact, both hashes, and the hold's lines. The custodian then files the Results amendment on main (§2 item 6).
   - Then the draft PR and both build gates.
   - A gate correction that changes code after the run voids the run as the run of record (I4). A correction to words only does not.
   - The merge follows the first piece's (`table-max-attribute-bytes-measurement`), at the advisor's pace (ADV-2026-12-05-07 item 6, kept by ADV-2026-12-05-10 item 7). After the merge, the owner's-index update of `kernel/README.md` (pointers only) follows as its own commit. It is not in this branch. The node's closing record lists the other rows of F5 as left without a note (item 3 above).
5. **Scope.**
   - **Changed:** `kernel/tests/slice_budgets.rs` (R1 to R12 and nothing else, with R3-alt only if an amendment takes it); `kernel/RESULTS.md` (N1 to N3, insertions only).
   - **Read and left untouched:** `engine/src/trace.rs`, `engine/src/stream.rs`, `engine/src/cancel.rs`, `kernel/src/lib.rs`, `protocol/data-plane/src/adapter_ws.rs`, `docs/08_Testing.md`, every dependency, `Cargo.toml`, `Cargo.lock`, and every workflow.
   - **Untouched, by name:** everything listed in §1's posture, and every other file.
6. **Where the results are recorded. No verdict is drafted.**
   - In this form, in one amendment headed Results, appended by the custodian on main after the run of record.
     - Its first line says it is post-result.
     - It carries the run log's printed cancellation lines and the artifact's `"verdict_note"`, `"cancellation"` object, `"hardware_profile"` and `"canary"` object. Each is byte-copied by script and marked so, with the sha256 of the log and of the artifact and the commit id A.
     - It also carries the custodian's run facts: the run's start and end by `date -u`; the exclusive hold's lines; the affinity read back; the environment the command ran with; and the drive the worktree's target sits on. It marks each prediction of §5 held or not held, by the figure that decides it.
   - The logs and the artifact are evidence, not Authority.
   - A result that leaves a case not scored goes to the advisor with the Results amendment. The advisor says then what follows and whether it goes to the human (ADV-2026-12-05-10 item 7).
   - Nothing is written to `kernel/RESULTS.md` beyond N1 to N3, and no `docs/08` row is added or given a verdict. A verdict goes to the advisor after the measurement, as its own matter, and the advisor says then whether it goes to the human (ADV-2026-12-05-07 item 6).

## §3. Fixtures, declared before any run

- **One fixture, unchanged and regenerated by the harness:** `target/fixtures/slice-budgets/polygons-100k.parquet`, from `FixtureSpec { features: CLASS_FEATURES, avg_vertices: CLASS_AVG_VERTICES, hole_every: 7, ..Default::default() }`, under the worktree's own target. It is not the 5 GB fixture. Its drive is recorded (§2 item 6) as a disclosure, not as a confound rule.
- The harness prints the fixture's facts (features, vertices, rings, bytes). They are carried in the Results amendment, and a difference from the first section's figures (100,000 features, 10,467,093 vertices, 114,286 rings, 151,812,642 bytes) is reported as such.

## §4. Tests and their mutation, declared before code

- **Which is which.** No test is added, and the one test, `measure_the_slice_against_docs_08`, keeps its name and its `#[ignore]`.
  - Pure recording: the new artifact fields, the prints, the reported intervals and the drop counts. None needs a mutation.
  - Measurement gates: the hard gates of R8 and R10 are budget gates on measured figures, as before, re-aimed to the pair. They are not behaviour tests, and no RECORDED MUTATION comment is written. R12 is not a budget gate: it fails a run that has a case not scored, by name.
  - Disclosed for the gates: OP1's rule (a case whose pair cannot be derived is not scored, is kept out of `misses` and fails the run by name as NOT SCORED) is a behaviour of the harness that no mutation observes in this piece. Observing one costs a whole harness run, which is heavy. A candidate, not declared: in `read_traced_cancel`, `trace::PRODUCER_CANCELLED` is replaced by a name that is never stamped. The prediction, not observed: the artifact's `"verdict_note"` holds NOT SCORED and no REGRESSION, and the run fails with "NOT SCORED - not a missed budget: mid-stream: ADR-018's pair not derivable in 30 of 30 trials, so no p50 or p95; cancel-before-first: ADR-018's pair not derivable in 30 of 30 trials, so no p50 or p95". A gate that asks for it takes it to the advisor, with its run, under class 4.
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
  - **P2 or P3 false:** OP1's rule, as ruled (ADV-2026-12-05-10 item 2), applies.
    - The case is not scored. It is recorded under NOT SCORED with its count of trials that cannot be derived and its per-trial samples, and never as a miss or a regression.
    - No trial is re-run to obtain derivable pairs, and nothing is resampled.
    - The result goes to the advisor with the Results amendment (ADV-2026-12-05-10 item 7).
  - **P4 false with a p95 at or above 100 ms:** the run of record is the custodian's, alone in its exclusive hold. THE MACHINE paragraph's re-run of a shared run's timing-sensitive failure therefore does not apply to it (ADV-2026-12-05-10 item 3). The miss stands as the harness's recorded REGRESSION, and the verdict matter goes to the advisor.
  - **P4 false otherwise:** recorded.
  - **P5 false:** those trials cannot be derived, and their case is not scored, under OP1's rule.
  - **P6 false:** an engine finding. It goes to the advisor, and no engine change is made here.
  - **P7 to P9 false:** recorded, and taken to the advisor with the Results amendment.
- **Declared unchanged:** every line of `slice_budgets.rs` outside R1 to R12; every other test file byte for byte; every product file.
- **Invalidators.** Each stops the work, and the stop goes to the advisor.
  - **I1:** a symbol, interface or table text of §0 differs at the dispatch base. This covers the trace API and constants; `observed_at`; `batches_after_cancel`; the CANCEL arm's order in `drive`; the stamp in `CancelToken::cancel`; and the notes' row labels and `**met**` cells.
  - **I2:** the change needs more than §2 item 2's allowance, or reading the pair needs a change to `engine/**`, `protocol/**`, `kernel/src/**`, a dependency, the lockfile, a build flag or CI.
  - **I3:** `start_trace` panics in a run. Some code started a trace.
  - **I4:** the timed run is at a commit other than A, from a tree that is not clean, from a debug build, or with a `Compiling` line in its log. Or code changed after the run of record.
  - **I5:** an edit outside §2 item 5's two files, or to an existing line of `kernel/RESULTS.md`.
  - **I6:** a run reaches its bound. It is stopped and void, and it is not run again under another bound.
  - **I7:** a hold returns 96 to 99. The command is not run another way, and the code and the script's output go to the custodian.
  - **I8:** the custodian's run facts show that the run of record was not made inside the custodian's exclusive hold with §6's affinity and settings. The facts read are the hold's lines, the affinity read back and the command's environment.
  - **I9:** `read_traced_cancel`'s bound fires in any trial. That is a stall, not a sample.
  - **I10:** F10's branch fact names a branch that changes either file.
- **Falsification:**
  - a trial whose `PRODUCER_CANCELLED` precedes its `CANCELLATION_REQUESTED` (a negative pair `segment_ms` would refuse);
  - a scored figure taken from a trace with dropped records;
  - a p95 printed for a case whose pair could not be derived in some trial;
  - a case not scored written into `misses` or under REGRESSION.

## §6. Instruments and runs

1. **The instrument:** §2 item 2 inside `measure_the_slice_against_docs_08`. The pair comes from the engine trace (F3). The reported figures come from the client's and the adapter's `Instant`s and from the trace. The canary readings are the harness's own, unchanged, and they are recorded. No threshold is declared on them, and none is added.
2. **The script checks:** `verify-cites`, `verify-quotes` (a floor), `verify-test-claims` and `verify-mutation`. Each is named with the tool's own last-change commit at the head (round 15 (c)).

**On this machine.**
- THE MACHINE paragraph (F8) applies to every agent's run below and is carried into each agent's brief as written. The custodian follows it too, with the exclusive hold that (0) gives a timed measurement.
- Every agent run listed here is inside a shared hold, one call each, with a bound, its start and end by `date -u`, and its exit code logged. The `scripts/plan` checks of item 2 are among these held runs (ADV-2026-12-05-05 item 5).
- A run at its bound is stopped, void, goes to the advisor, and is not run again under another bound.
- Every run is from the worktree's root, on a per-worktree target.
- In every shared hold, `CARGO_BUILD_JOBS=8`, `RUST_TEST_THREADS=8` and `CARGO_PROFILE_RELEASE_DEBUG=false` are set for every cargo run. In the exclusive hold, `CARGO_PROFILE_RELEASE_DEBUG=false` alone is set, so that the timed run reuses the build (F11).

- **The worker, at A:**
  - **D:'s free space, before the build.** The brief has the worker read D:'s free space, with the time by `date -u`, against D:'s floor of 30 GB (F8). Under the floor no build starts: the worker stops and reports to the custodian.
  - **The release build**, once, not timed, in a shared hold: `cargo test --release -p spatial-kernel --test slice_budgets --locked --no-run`. Estimate 20 to 50 minutes from a fresh target, bound 90 minutes.
  - `cargo fmt --all -- --check`: a lint, free under the rule.
  - From the root, each in a shared hold: `node scripts/plan/verify-cites.mjs`, `node scripts/plan/verify-test-claims.mjs` and `node scripts/plan/verify-mutation.mjs`, each under 600 seconds; `node scripts/plan/verify-quotes.mjs` under 900 seconds.
- **The timed run of record, at A, once.** It is the custodian's own call, in the custodian's exclusive hold, not a tester's (ADV-2026-12-05-10 item 3).
  - Before it: in the worktree, `git status --porcelain` is empty and `git rev-parse HEAD` equals A.
  - Command: `cargo test --release -p spatial-kernel --test slice_budgets --locked -- --ignored --nocapture`.
  - Duration: estimate 4 to 8 minutes. That covers the fixture, five opens, 60 cancel trials each with a wait of up to about a second, 7 full streams, 6 selectivity runs, four canary points and the harness's 20-second settle. Bound 30 minutes.
  - **The hold.** One Bash call holds the exclusive hold, the command and the release. The hold has `-Minutes 30` (the bound), and `-NotQuietMinutes` and `-MaxWaitMinutes` below the Bash call's timeout. The bound is not over 30 minutes, so (0) asks for no booking. A 96 to 99 is I7, and a 96 naming another heavy run is retried when status shows none.
  - **Affinity:** the custodian session's pin to cores 0 to 7 (affinity 0xFF), which (0) keeps. It is read back before the call and recorded.
  - **Job settings:** `CARGO_BUILD_JOBS` and `RUST_TEST_THREADS` are not set. Fable's note (a) (advice) says to drop them in an exclusive hold, and (0) names them for shared runs. `CARGO_PROFILE_RELEASE_DEBUG=false` is set (F11). By the drafter's reading of cargo, not tested here, the two dropped settings are not inputs to the build's fingerprint. I4's `Compiling` check catches a rebuild if that reading is wrong.
  - **Where the rule is written:** `governance/AUTONOMY.md`, Part B of the standing items, item 2, the item numbered (0), quoted in F8. Its source is `state/directives/2026-10-06-machine-script-adopted.md`, item 2, with Fable's notes (a) and (c) there as advice. Nothing is added to the machine's rules here.
  - Right after the run, the custodian copies the run's log (the call's whole output, written to a file truncated at the run's start) and `target/slice-evidence/slice-budgets.json` to a folder the custodian names. It records each file's sha256 and size in bytes, the hold's lines and the run's start and end. These are the custodian's run facts.
- **Number of timed runs: one.** A second run at A is made only if the first is void under I4, I6 or I8. A 96 to 99 is not a run. The draft's second case (a timing-sensitive failure seen in a shared run, re-run alone) falls away for the run of record, which is already alone (ADV-2026-12-05-10 item 3). A second run is reported beside the first. No run is made to obtain derivable trials or a different p95.
- **The reviewer** reads the run log, the artifact, the copies' hashes, the custodian's run facts and each script check's log. It does not repeat the timed run, because a second timed run is a second measurement and not a check of the first. A gate that wants one asks the advisor.
- **Where each script check runs.** The branch changes `kernel/tests/slice_budgets.rs`, so Governance CI runs on the pull request (F7).
  - `verify-cites`, `verify-quotes` and `verify-test-claims` run at A on this machine, as above, and again in Governance CI on the pull request. The local runs at A are the checks of record, and the CI runs are read at the head.
  - `verify-mutation` is in no workflow, so its local run at A is its only run.
  - `verify:plan`, the queue and site drift checks, `moved-map`, `forms-layout` and the scripts' `node --test` run in Governance CI on the pull request, and on main at this form's commit and at the Results amendment's commit. They are not run locally.
- **On GitHub:** Product CI — Rust's three entries at the head (build of every test target, ordinary suite, ignored list naming `measure_the_slice_against_docs_08`), and `rust-fmt.yml`.
- **Not run:** the app, a port, an e2e suite, `kernel/tests/indexed_budgets.rs`, a local `cargo test --workspace`, or any timed run beyond the one declared.

## §7. Declared values and ceilings

- **One new constant:** `TRACE_POLL` = 1 s, the sleep between checks of the wait for `PRODUCER_FINISHED`, bounded by the existing `RECV_DEADLINE` = 60 s (ADR-010 rule 6, declared at its site with the quantity it bounds). The reason its doc gives is §9's question Q-A1. `CANCEL_TRIALS` stays 30, and every other constant is unchanged.
- **Size budget:** at most 450 changed lines, insertions plus deletions, over at most 2 files (`kernel/tests/slice_budgets.rs` and `kernel/RESULTS.md`).
  - Counting: `git diff --numstat <merge-base>...<head> -- . ':!governance/forms/kernel/SLICE-BUDGETS-CANCEL-CELLS-ON-TRACE-PAIR-PREREGISTRATION.md' ':!governance/PLAN.yaml' ':!governance/CUSTODIAN-QUEUE.*' ':!site/**' ':!state/**'`, at a named commit, with the merge base read as `git merge-base origin/main <head>`.
  - An overrun is class 8, and this line is never edited to match.
- **Estimate:**
  - `slice_budgets.rs` about 265 added and 113 removed. R3 accounts for about 84; R7 for about 68 added and 43 removed; R8 and R10 to R12 for about 59 added and 23 removed; the rest is spread across R1, R2, R4 to R6 and R9. Taking R3-alt adds 1;
  - `kernel/RESULTS.md` 6 added and 0 removed;
  - about 384 in all;
  - this form about 760 lines.
- **Bounds:** the release build 90 minutes; the timed run 30 minutes; `verify-quotes` 900 seconds; each other script check 600 seconds; each trial's wait `RECV_DEADLINE`.

## §8. Block-on-sight

1. Any change to `engine/**` (`engine/src/trace.rs` among it), `protocol/**`, `kernel/src/**`, `docs/08_Testing.md`, an ADR, a dependency, `Cargo.toml`, `Cargo.lock`, a build flag or a workflow.
2. A change to the budget, `CANCEL_TRIALS`, `pct`, the percentile carried, or the after-cancel or resident gates. Also a scored figure taken from anything but ADR-018's pair, or from a trace with dropped records.
3. Any of these for a case whose pair could not be derived in some trial:
   - a p50 or p95 printed or written for it;
   - the case placed in `misses` or under REGRESSION;
   - the case called missed, a regression or met in the code, the artifact or any record.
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
10. Holds and bounds:
    - a run past its bound reported as valid;
    - a run of §6 other than the timed run of record, the script checks among them, outside a shared hold;
    - the timed run of record outside the custodian's exclusive hold, or made by any agent.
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
  - §0's facts against the code at the head's merge base, F11 among them;
  - ADR-018 items 1 to 3, the clarification under item 6, and the Consequences against §2 and N1 to N3. This includes item 1's reading of the reported figure (§1's note) and the reading that a case with no p95 is not scored (ADV-2026-12-05-10 item 2);
  - `docs/08`'s cancellation line, and F9's reading of the reference hardware;
  - ADR-010 rule 6 for `TRACE_POLL`;
  - **Q-A1, the gate's to answer:** does `governance/AUTONOMY.md` §37 (F8) reach a wait loop inside a harness's own code? If it does, R3 stands. If it does not, R3-alt replaces R3's three doc lines on `TRACE_POLL`, by an amendment before dispatch;
  - docs/01 and docs/02, and the caller rule: nothing added to product code;
  - ADR-006: no operation and no class;
  - the posture, with the gate's three sentences;
  - §8, item by item.
- **Reviewer:**
  - the full diff, `origin/main...HEAD`, against R1 to R12 (and R3-alt if taken) and N1 to N3 byte for byte, apart from rustfmt;
  - the custodian's run facts of the timed run (I4, I8) and the copies' hashes;
  - the Results amendment's byte-copies against the log and the artifact;
  - §7 recounted;
  - the script checks' logs;
  - the CI logs at the head.
- **Suites, green before either gate:** §6's worker runs at A, the custodian's run facts of the timed run, and Governance CI and Product CI — Rust at the head.
- **Operator:** none. Nothing an operator can see changes.
- **Where and in what order:** §2 item 4. A worker pushes in a call of its own, and a stop pushes the branch as it stands. The merge request asks for a merge commit and names the base.

## §10. Amendments (opens empty, append-only; classes 1 to 9; each correction round ends with a superseded index)

*The custodian, the form gates' round at `56ed178fc13a76a36632436499a14351d45e2d84`, attempt 1, before any code, before any build or run and before any outcome has been seen: Amendments 1 and 2 below are the two form gates' amendments, byte-copied from their reports (`state/consults/gates/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-form-gate-architect.md`, the architect, FAIL on words only, gate-log row 1011; `state/consults/gates/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-form-gate-reviewer.md`, the reviewer, PASS WITH NOTES, gate-log row 1012). The custodian's only changes: Amendment 1's `<n>` numbered 1, as its report asks; Amendment 2's quote markers removed, its bold heading made a heading of this level and numbered 2 in place of 1. Classes: class 5 where a gate narrows what the piece may claim or test (Amendment 1, items 1 to 3), class 3 for the record corrections (Amendment 1, items 4 and 5; Amendment 2). Both go onto main together by ADV-2026-12-05-11 item 5 (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-11-pr-392-merge-doc-1-one-class-3-row-after-the-merge-n2-no-refusal-the-slice-budgets-form-a-narrow-architect-re-read.md`), the advisor's ruling under the delegation of 2026-11-13, not the human's words: the architect then reads once more, narrowly, the items that answer C1 and E1, read only, with no run, and its verdict closes the form gate; the reviewer's D1 to D3 land with no second read; no build starts before the architect's verdict. Where both amendments change one sentence, the architect's read takes it as it landed.*

### Amendment 1 — the architect's form gate, attempt 1, at 56ed178f; before dispatch, no build, no run, no outcome seen

Words only. No code text of R1 to R12 changes except the doc lines on `TRACE_POLL`.

1. Q-A1, answered by the architect: `governance/AUTONOMY.md` §37 does not reach a wait loop inside a harness's own code. R3-alt is taken, in these words, which replace R3's three doc lines above `const TRACE_POLL` and R3-alt's four lines alike:
   ```rust
   /// The wait for a trial's `PRODUCER_FINISHED` checks once, then once a second, until
   /// `RECV_DEADLINE` has passed. The wait enters no figure: the pair and the quiescent interval are
   /// read from the trace's own stamps, and the trial's other figures are taken before the wait. It
   /// adds at most about a second per trial after the producer finishes, and so sets the idle time
   /// before the next trial; that effect is not measured. Past `RECV_DEADLINE` the run fails and
   /// names the wait.
   ```
   §7's estimate reads "Taking R3-alt adds 3"; §7's budget line is not edited.
2. §1, "May not claim", last bullet: its second sentence, "It shows only that the producer left through an exit that does not stamp, or that the trace dropped records.", is replaced by: "It shows only that an end of the pair is absent from that trial's trace, or that the pair runs backwards, or that the trace dropped records; the artifact does not tell an absent `PRODUCER_CANCELLED` from a pair that runs backwards. F4 names one cause by reading, the producer leaving through an exit that does not stamp; the run does not show which cause it was."
3. §5, Falsification, first bullet ("a trial whose `PRODUCER_CANCELLED` precedes its `CANCELLATION_REQUESTED` (a negative pair `segment_ms` would refuse);") is withdrawn: `segment_ms` returns `None` for it, the harness records the trial as not derivable, and the artifact does not tell it from an absent end, so this piece cannot observe it. The other three bullets stand.
4. N3: its sentence "This section's tree pin is not a git commit, so that its run computed the same interval is read from the harness and is not proven here." is replaced by: "This section names its tree as commit `15db779` on its cut branch, beside a source pin that is a combined hash; the harness was not read at that commit for this note, so that its run computed the same interval is read from the harness at main and is not proven here." §8 item 6 and I1 read N3 as amended here. F5's sentence "The section's tree pin is a combined hash, not a git commit." is superseded by the same fact.
5. F7's sentence "The shell and viewer workflows do not run." is superseded: Product CI — shell runs on the pull request (its `pull_request` paths include `kernel/**`; jobs `shell` and `tauri-build`); the viewer workflow does not run. §9's "Suites, green before either gate" adds Product CI — shell at the head.

Superseded index: R3's doc lines on `TRACE_POLL` and R3-alt's four lines (item 1); §1's last "may not claim" bullet, second sentence (item 2); §5 Falsification, first bullet (item 3); N3's tree-pin sentence and F5's tree-pin sentence (item 4); F7's shell sentence and §9's suites line (item 5).

### Amendment 2 — before dispatch, from the reviewer's form gate (attempt 1); words only. No text of §2 item 2 or §2 item 3 changes, and no prediction, invalidator, bound or budget changes.

1. **The Authority block.** ADV-2026-12-05-07 item 6 has five sub-points, not four. The block reproduces the first four, each byte-equal to its source. The fifth, verbatim, byte-copied from that file: "Its merge follows the first piece's, at my pace." §2 item 4 carries it.
2. **§8 item 3 and §5's Falsification, read narrowly.** "a p50 or p95 printed or written for it" (§8 item 3) and "a p95 printed for a case whose pair could not be derived in some trial" (§5) mean a percentile of ADR-018's pair. The client-to-adapter and cancel-to-terminal percentiles, which R7 writes and R9 prints for every case, a case not scored among them, are reported figures with no budget (§2 item 1), and neither item reaches them. "the case placed in `misses` or under REGRESSION" (§8 item 3) and "a case not scored written into `misses` or under REGRESSION" (§5) mean a miss on the cancellation budget, which is R8's push for a named case. The after-cancel and producer-resident gates are unchanged (§1's posture) and name no case. Their miss under REGRESSION, in a run that also has a case not scored, is outside both items.
3. **`cargo fmt --all -- --check` (§6, the worker at A).** It is a lint, free under THE MACHINE paragraph (F8), and it runs outside a hold. Its bound is 300 seconds; its start and end are taken by `date -u` and its exit code is logged. §6's sentence "Every agent run listed here is inside a shared hold" and §8 item 10's second bullet do not reach it.

*Superseded index of this round (the custodian's): Amendment 1's own index, above; from Amendment 2, the Authority block's words on item 6's four sub-points (item 1). Amendment 2's items 2 and 3 withdraw no text: they fix how §8 item 3, §5's Falsification, §6 and §8 item 10 are read.*

*The custodian, the architect's narrow re-read at `c4da908c38f308c54c3f4e47374133be0a1e3ab0`, attempt 2, PASS WITH NOTES (`state/consults/gates/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-form-gate-architect-attempt-2.md`, gate-log row 1013), before any code, before any build or run and before any outcome has been seen: C1 and E1 are closed, and its verdict closes the form gate (ADV-2026-12-05-11 item 5). Amendment 3 below is its DA-1 amendment, byte-copied from its report; the custodian's only change is its `<n>`, numbered 3. Class: as Amendment 1 item 1. DA-1 is Documentation, words only, and none of its words are the human's; it lands with no second read, under AUTONOMY §31 (d), as the reviewer's D1 to D3 do by the same ruling. Its Old span occurs once in this form, in Amendment 1 item 1.*

### Amendment 3 — the architect's form gate, attempt 2, at c4da908c; before dispatch, no build, no run, no outcome seen

Words only. No code text of R1 to R12 changes except the doc lines on `TRACE_POLL`.

1. The doc lines Amendment 1 item 1 gives above `const TRACE_POLL` are replaced. Old:
   ```rust
   /// The wait for a trial's `PRODUCER_FINISHED` checks once, then once a second, until
   /// `RECV_DEADLINE` has passed. The wait enters no figure: the pair and the quiescent interval are
   /// read from the trace's own stamps, and the trial's other figures are taken before the wait. It
   /// adds at most about a second per trial after the producer finishes, and so sets the idle time
   /// before the next trial; that effect is not measured. Past `RECV_DEADLINE` the run fails and
   /// names the wait.
   ```
   New:
   ```rust
   /// The wait for a trial's `PRODUCER_FINISHED` checks once, then once a second, until
   /// `RECV_DEADLINE` has passed. The wait enters no figure: the pair, the quiescent interval and the
   /// drop count are read from the trace once `PRODUCER_FINISHED`, the trial's last stamp, is in
   /// it, and the trial's other figures are taken before the wait. It adds at most about a second per
   /// trial after the producer finishes, and so lengthens the idle time before the next trial; that
   /// effect is not measured. Past `RECV_DEADLINE` the run fails and names the wait.
   ```
   The line count is unchanged (six), so §7's "Taking R3-alt adds 3" stands.

Superseded index: Amendment 1 item 1's six doc lines on `TRACE_POLL` (item 1).

### Amendment 4 — Results (class 1, post-result: written by the custodian on main after the run of record at A had been seen; nothing above is edited, and no test, assertion, prediction or code line changes)

Post-result. It is the record §2 item 6 asks for, of the run of record at A, with the item ADV-2026-12-05-12 item 5 asks for (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-12-the-slice-budgets-run-at-a-not-void-under-i8-the-run-of-record-the-affinity-named-as-it-fell-each-build-gate-reads-i8.md`).

1. **Commit A:** `f4155f0027268f41276606d691bf7d07e3e773d6` on `cut/slice-budgets-cancel-cells-on-trace-pair`, cut from main `ede747ea338b86e22d75be04a0f0315c7e73dcbc`. Its two files at A, named in words (ADV-2026-12-05-11): `kernel/tests/slice_budgets.rs`, 53239 bytes, 1153 lines; `kernel/RESULTS.md`, 362312 bytes, 4873 lines. By `git diff --numstat` from the base to A: 339 changed lines over 2 files, against §7's 450. The worker's report, with its release build, its two rustfmt layout changes and its four script checks: `state/consults/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-build-worker-report-at-f4155f00.md`.
2. **The run of record,** the custodian's own call, at A, from `D:/wt/sbc` with a clean tree, from 2026-12-05T09:05:32Z to 2026-12-05T09:07:11Z (date -u), exit 0. The command is §6's. The worktree's target folder is `D:/wt-targets/sbc-target`, on drive D:; the harness writes its artifact under the worktree's own `target` folder, also on D:. The environment it ran with, verbatim from the file the call wrote:
   ```text
   CARGO_TARGET_DIR=D:/wt-targets/sbc-target
   TEMP=D:/wt-data/sbc/tmp
   CARGO_PROFILE_RELEASE_DEBUG=false
   TMP=D:/wt-data/sbc/tmp
   ```
   The log's first line, its producer-resident line and its test line, byte-copied by script, verbatim. The first shows no build, and no line of the log holds `Compiling` (I4):
   ```text
   Finished `release` profile [optimized] target(s) in 0.38s
   producer-resident peak 1727968 B vs declared bound 83886080 B; private commit peak 88616960 B
   test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 98.46s
   ```
   - The log: 1588 bytes, sha256 0377ab1e68dd36a1ac0cd4632b61a334fd09a2d3ffd9b61af420c09a4d55e676. The artifact, `slice-budgets.json`: 10890 bytes, sha256 ee7de2d2e48d96af0b1578d1de5df0f5c97868a00b3853567ad82ad80e95f9e2. Both were copied, with the hold's lines, the environment and the affinity reading, to `D:/spatial-ide-local-evidence/2026-12-05-sbc-run-of-record`, outside the repository; each copy is byte-equal to its source.
3. **The printed cancellation lines,** byte-copied by script from the log, verbatim:
   ```text
   cancel mid-stream   pair p50 0.003 ms  p95 0.080 ms  max 0.182 ms  (n=30, max batches after cancel 0)
   cancel mid-stream   reported, no budget: client to adapter p50 0.075 ms  p95 0.104 ms
   cancel before first pair p50 4.147 ms  p95 6.082 ms  max 6.239 ms  (n=30, max batches after cancel 0)
   cancel before first reported, no budget: client to adapter p50 0.192 ms  p95 0.253 ms
   ```
4. **The artifact's fields** §2 item 6 names, each byte-copied by script from the artifact, unchanged, in the artifact's order of these four:
   ```json
     "verdict_note": "all hard gates met; no docs/08 row's verdict is given by this run",
     "hardware_profile": "Intel(R) Core(TM) i9-9980HK CPU @ 2.40GHz | cores 8/16 | RAM 63.7 GiB | Microsoft Windows 10 Pro 19045",
     "cancellation": {
       "budget": "docs/08 — cancellation acknowledged < 100 ms, any operation, scored as ADR-018 defines it",
       "scored": "ADR-018's pair, read from one engine trace per trial: CANCELLATION_REQUESTED (cancel_requested, stamped inside CancelToken::cancel when the adapter cancels the source) to PRODUCER_CANCELLED (cancel_observed, stamped by the producer); both are offsets from the trace's single Instant origin, read after the producer stamped PRODUCER_FINISHED",
       "reported_no_budget": "client_to_adapter: the adapter's own Instant when it parses the CANCEL frame minus the client's Instant immediately before the send; this is the interval of kernel/RESULTS.md's earlier cancellation rows and not ADR-018's pair. requested_to_finished: CANCELLATION_REQUESTED to PRODUCER_FINISHED, the quiescent instant",
       "underivable_rule": "a trial whose pair is absent or runs backwards, or whose trace dropped records, is not derivable; a case with any such trial has no p50 or p95 (null) and is not scored: it has no verdict and is neither a missed budget nor a regression; verdict_note names it under NOT SCORED, apart from REGRESSION, and the run fails by name as NOT SCORED",
       "trials_per_case": 30,
       "percentile_method": "nearest rank over the sorted samples (sort and index), raw samples included",
       "mid_stream": {
         "pair_p50_ms": 0.003, "pair_p95_ms": 0.080,
         "pair_min_ms": 0.001, "pair_max_ms": 0.182,
         "pair_underivable_trials": 0,
         "pair_samples_ms": [0.002, 0.035, 0.001, 0.001, 0.001, 0.007, 0.182, 0.001, 0.005, 0.010, 0.003, 0.002, 0.001, 0.002, 0.021, 0.070, 0.041, 0.001, 0.006, 0.065, 0.001, 0.029, 0.001, 0.003, 0.080, 0.001, 0.029, 0.001, 0.041, 0.001],
         "trace_dropped_records": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
         "requested_to_finished_samples_ms": [6.877, 6.565, 6.471, 6.486, 6.492, 6.611, 6.590, 6.438, 6.591, 6.630, 6.962, 6.693, 6.440, 6.228, 6.461, 5.171, 6.297, 6.711, 5.091, 5.330, 6.287, 5.184, 6.072, 6.616, 5.095, 5.381, 5.096, 5.043, 5.230, 5.077],
         "client_to_adapter_p50_ms": 0.075, "client_to_adapter_p95_ms": 0.104,
         "client_to_adapter_samples_ms": [0.085, 0.075, 0.074, 0.078, 0.071, 0.077, 0.080, 0.071, 0.074, 0.104, 0.073, 0.079, 0.073, 0.108, 0.075, 0.072, 0.080, 0.074, 0.074, 0.080, 0.077, 0.073, 0.079, 0.072, 0.079, 0.076, 0.100, 0.078, 0.071, 0.073],
         "batches_generated_after_cancel_max": 0,
         "cancel_to_terminal_p50_ms": 0.163, "cancel_to_terminal_p95_ms": 0.231,
         "batches_after_cancel": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
       },
       "before_first_batch": {
         "note": "no credit granted, so nothing was ever delivered; the query is running when the CANCEL arrives. This is the case a flag polled between batches cannot serve.",
         "pair_p50_ms": 4.147, "pair_p95_ms": 6.082,
         "pair_min_ms": 1.985, "pair_max_ms": 6.239,
         "pair_underivable_trials": 0,
         "pair_samples_ms": [5.006, 5.221, 2.426, 5.578, 4.347, 4.061, 4.467, 5.892, 2.677, 5.738, 6.239, 2.937, 4.592, 3.843, 3.795, 2.170, 3.370, 6.082, 4.147, 2.853, 5.726, 5.979, 4.330, 2.619, 2.309, 4.698, 3.403, 5.960, 1.985, 3.436],
         "trace_dropped_records": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
         "requested_to_finished_samples_ms": [7.220, 7.143, 4.358, 7.504, 6.362, 6.069, 6.692, 8.059, 4.512, 7.663, 8.199, 5.083, 6.559, 5.732, 5.870, 4.205, 5.425, 8.091, 6.079, 4.747, 7.683, 8.923, 6.317, 4.528, 4.354, 7.020, 5.311, 8.093, 3.992, 5.420],
         "client_to_adapter_p50_ms": 0.192, "client_to_adapter_p95_ms": 0.253,
         "client_to_adapter_samples_ms": [0.235, 0.211, 0.170, 0.170, 0.172, 0.116, 0.250, 0.178, 0.253, 0.247, 0.169, 0.171, 0.231, 0.235, 0.162, 0.192, 0.257, 0.190, 0.154, 0.212, 0.225, 0.218, 0.216, 0.183, 0.183, 0.248, 0.174, 0.201, 0.197, 0.166],
         "batches_generated_after_cancel_max": 0,
         "cancel_to_terminal_p50_ms": 0.430, "cancel_to_terminal_p95_ms": 0.523,
         "batches_after_cancel": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
       }
     },
     "canary": {
       "instrument": "fixed transport-insensitive integer loop; touches no socket and no database",
       "short_iterations": 40000000,
       "long_iterations": 400000000,
       "instrument_finding": "the 40M-iteration canary that kernel/tests/concurrency_in_situ.rs uses is too short to be a stable instrument on this hardware: it sits inside the CPU's own frequency-transition window. Read the dispersion of the canary_40m_ms samples in this artifact rather than any figure quoted in prose -- an earlier version of this string quoted 'near 7 ms' and 'up to 3x', neither of which was a measurement taken from any run. The 400M-iteration reading is carried alongside it and is the one a reader should use.",
       "start": {"short_ms": [10.932, 10.938, 10.738, 10.532, 10.885], "short_min_ms": 10.532, "long_ms": [109.781, 111.884, 111.158], "long_min_ms": 109.781},
       "mid_after_cancel_trials": {"short_ms": [11.778, 11.199, 11.267, 10.465, 13.219], "short_min_ms": 10.465, "long_ms": [106.898, 108.766, 109.055], "long_min_ms": 106.898},
       "end": {"short_ms": [10.879, 10.656, 10.865, 10.752, 10.669], "short_min_ms": 10.656, "long_ms": [108.580, 108.988, 108.940], "long_min_ms": 108.580},
       "settled_after_20s_idle": {"short_ms": [16.357, 11.173, 11.419, 11.162, 10.756], "short_min_ms": 10.756, "long_ms": [108.352, 110.485, 110.140], "long_min_ms": 108.352},
       "why_four_points": "two readings cannot separate 'the machine drifted' from 'this harness left work running behind it'; a mid-run reading and a settled reading can"
     }
   ```
5. **The affinity** (ADV-2026-12-05-12 item 5).
   - §6's sentence, in its words, byte-copied by script from §6 above:
   ```text
   **Affinity:** the custodian session's pin to cores 0 to 7 (affinity 0xFF), which (0) keeps. It is read back before the call and recorded.
   ```
   - The exclusive hold's lines, verbatim, with the process ids masked; the fourth and fifth are the hold and its release:
   ```text
   MACHINE_QUEUED exclusive project=SpatialIDE: waiting to be first, for no other heavy run, 120 s since the last one, and 60 one-second samples averaging under 10% with at most 5 over 25%
   MACHINE_WAITING exclusive: quiet=False average=3.0% peaks-over-25=0 samples=5 others=none since-last-end=299s because: samples 5/60
   MACHINE_QUIET quiet=True average=2.9% peaks-over-25=0 samples=60 others=none since-last-end=358s
   MACHINE_HOLD exclusive project=SpatialIDE cores=all affinity=FFFF shell=bash.exe:<pid> also=bash.exe:<pid> (commands started from now on inherit it; release when done)
   MACHINE_RELEASED project=SpatialIDE shell=bash.exe:<pid> affinity=FF (cores 0-7)
   ```
   - The session pin had lapsed since this session's process started at 2026-12-03T00:19:12Z, a restart; it read 65535. It was set again to 255 at 2026-12-05T09:03:50Z, and a new call read back 255 at 2026-12-05T09:03:59Z, before the call (date -u, the hold note). The affinity read inside the hold, just before the command, was 65535 (FFFF), as the hold's line gives it.
   - I8 was raised as a stop and came to the advisor at 2026-12-05T09:08:12Z (the hold note), before anything was filed. ADV-2026-12-05-12 rules that the run is not void under I8 and is the run of record, and that no second run is made.
   - §6's clause that (0) keeps the session pin does not hold inside an exclusive hold: the adopted script widens the hold's shell to all cores and puts the pin back at release. The run facts name the affinity FFFF. No figure is stated for 0xFF, and none of this says the run was made at 0xFF (ADV-2026-12-05-12 item 4).
6. **The predictions of §5,** each marked by the figure that decides it, taken by script from the artifact and the log above.
   - **P1:** held at A for the build and the run: the worker's release build exited 0, and the run of record completed with its one test passed and no panic. Product CI at the head is read at the pull request, before the build gates.
   - **P2:** held. Mid-stream: 30 of 30 trials derivable.
   - **P3:** held. Before the first batch: 30 of 30 trials derivable.
   - **P4:** held mid-stream: pair p95 0.08 ms, below 5 ms; max 0.182 ms, below 100 ms. **Not held** before the first batch: pair p95 6.082 ms, at or above 5 ms; its max is 6.239 ms, below 100 ms. By §5, P4 false with a p95 below 100 ms is recorded.
   - **P5:** held. `trace_dropped_records` is 0 in all 60 trials.
   - **P6:** held. In all 60 trials, requested to finished is at least the pair. The smallest margin is 5.015 ms mid-stream and 1.835 ms before the first batch.
   - **P7:** held. Client-to-adapter p95: 0.104 ms mid-stream and 0.253 ms before the first batch, each below 5 ms. It is reported only.
   - **P8:** held. Batches after cancel: 0 in every trial of both cases, against at most 1. The producer-resident peak is within its declared bound, by the producer-resident line in item 2.
   - **P9:** held. The `hardware_profile` in item 4 names the machine, with 8 cores and 16 threads.
7. **What follows** (§5).
   - Both cases are scored, so nothing goes to the advisor as not scored (ADV-2026-12-05-10 item 7).
   - P4's miss before the first batch is recorded. No budget, sample count, percentile rule or verdict rule changes.
   - The verdict on a `docs/08` row is not given here; it goes to the advisor after the measurement, as its own matter (ADV-2026-12-05-07 item 6).
   - Next: the draft pull request and both build gates. Each gate brief gives the run facts, both readings of I8 and ADV-2026-12-05-12's path; each gate gives its own reading of I8 and of §8 item 9 (ADV-2026-12-05-12 item 6).
8. **What this is not:** the log and the artifact are evidence, not Authority. This is not a `docs/08` row and gives no verdict. No figure here is compared with a figure of another session or with the earlier rows (the artifact's `comparison_scope`). Nothing is written to `kernel/RESULTS.md` beyond N1 to N3.

Superseded index: §6's clause that (0) keeps the session pin, for a run inside an exclusive hold (item 5; ADV-2026-12-05-12 item 5). §6 is not edited.

### Amendment 5 — class 1, post-result: written by the custodian on main after the run of record and both build gates had been seen; no figure, prediction, test, assertion or code line changes (ADV-2026-12-05-15, ADV-2026-12-05-16)

Whose words stand in each item (ADV-2026-12-05-15 item 6): item 1 is the build-gate architect's row, byte-copied by script from its filed report `state/consults/gates/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-build-gate-at-f4155f00-architect.md`; item 2 is the build-gate reviewer's item 3 without its number, byte-copied by script from its filed report `state/consults/gates/2026-12-05-slice-budgets-cancel-cells-on-trace-pair-build-gate-at-f4155f00-reviewer.md`, then one sentence of the custodian's (ADV-2026-12-05-16); item 3 is the custodian's. The rulings: `state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-15-pr-393-one-amendment-5-class-1-the-architects-row-the-reviewers-time-p1s-ci-half-round-15-e-not-the-worker-report.md` and `state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-16-amendment-5-item-2-the-reviewers-item-whole-one-custodian-sentence-item-3-names-the-run-compared-with.md`.

1. Amendment 4 item 4 calls its four fields copied unchanged in the artifact's order, but it sets `cancellation` before `canary`, which the artifact holds the other way round, and it ends `canary`'s block without the comma that follows that object's closing brace in the artifact; item 2 copies the log's first line without its four leading spaces. The other bytes of those blocks are as the artifact and the log hold them, whose sha256s item 2 gives. The proof is the build-gate reviewer's byte comparison of each block with those two files.
2. Amendment 4 item 5 gives no time for the affinity read inside the hold: `r-01-affinity.txt` was written at 2026-12-05T09:05:32Z (its mtime), before the run's start file. The custodian's sentence (ADV-2026-12-05-16): by the custodian's script, `r-01-affinity.txt` was last modified at 2026-12-05T09:05:32.596Z and `r-01-start.txt` at 2026-12-05T09:05:32.640Z, and the start file's time is the later.
3. P1's CI half, by reference (the custodian's words; the facts by script from the runs and their job logs). Product CI — Rust workspace at A: the push run 47501891610 and the pull-request run 47506558550, each with its three entries (windows-latest, macos-latest, ubuntu-24.04) concluded success. The base `ede747ea338b86e22d75be04a0f0315c7e73dcbc` has no Rust workspace run of its own. The run compared with is 47459741669 at `93fb358d6ce83617bd4fd5c3bbd0a73d672fe70e`, main's last run of that workflow before the base; that commit is an ancestor of the base, and outside governance/, state/ and site/ the two differ only in 4 files under frontends/shell/. The ordinary suite's counts, summed from each entry's `test result:` lines, are the same per entry at A in both runs and in run 47459741669: windows-latest 135 results, 1205 passed, 0 failed, 67 ignored; macos-latest 135 results, 1155 passed, 0 failed, 91 ignored; ubuntu-24.04 135 results, 1155 passed, 0 failed, 91 ignored; so P1's clause on the counts is held. Each entry's log in those three runs lists `measure_the_slice_against_docs_08` as ignored; the build-gate reviewer read that in the push run's windows-latest entry (its check 6). P1 is held.

Superseded index: Amendment 4 item 4's words "unchanged, in the artifact's order of these four"; Amendment 4 item 2's claim that the log's first line is verbatim (item 1).

### Amendment 6 — the closing records (class 1, post-merge: references only, written by the custodian on main after the merge; nothing above is edited, and no figure, prediction, test, assertion or code line changes)

1. **Merged** by the advisor under the grant, at 2026-12-05T11:04:10Z by GitHub, merge commit `b20bbdd135247f4a3d89f3fa1d8249c8d9310a8a` (two parents: main `07a1ffd6` and the branch head `f4155f00`), a merge commit, as the merge request asked. The verdict, MERGE, is filed as `state/consults/merge-checks/PR-393-f4155f002726.md`. ADV-2026-12-05-17, which had one sentence of the pull request's body corrected before the merge, is filed as `state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-17-pr-393-one-sentence-of-the-body-corrected-no-gate-reads-again-two-notes-for-the-closing-records.md`; the body was corrected as its item 2 gives it, and no gate read again (its item 3).
2. **Main's runs at the merge commit,** as read at 2026-12-05T11:24:50Z: 7 runs, all completed with success (Exposure scan 47512553039; Rust fmt 47512553037; Ported notices 47512552933; Pages — plan, site, deploy 47512552937; Governance CI — plan, queue, site 47512553042; Product CI — shell 47512553018; Product CI — Rust workspace 47512552980). The advisor's next merge waits for these runs and for this records commit's runs.
3. **The closing records,** by literal paths, as logged at 2026-12-05T11:04:57Z and 2026-12-05T11:07:04Z (date -u, the hold note): the worktree D:/wt/sbc, with the branch kept on the remote at its head; the read checkout D:/wt/read-1205m; the data folders D:/wt-data/sbc and D:/wt-data/sbc-gate; the build folder D:/wt-targets/sbc-target, cargo output only. Before their removal, the top-level files of the two data folders (35 and 33 files) were copied to the subfolders `sbc` and `sbc-gate` of the local evidence folder D:/spatial-ide-local-evidence/2026-12-05-sbc-run-of-record, outside the repository, each copy byte-equal to its source. The run of record's log and artifact are in that folder, each with the size and sha256 Amendment 4 gives. The harness's fixture lived under the worktree's own `target/fixtures/slice-budgets` and went with the worktree; the harness writes it anew at each run (§3).
4. **The other rows of F5, left without a note** (§2 items 3 and 4; OP2, ADV-2026-12-05-10 item 4), as F5 lists them:
   - second and third sections: the index-build, identity-scan, scan-phase and grid-population rows, from the canceller's instant before `cancel()` to the worker's return;
   - fifth section: the stream-at-scale row (`cancel()` to the consumer's next return) and the publish A6 row (to `boundary::execute` returning, which ADR-018's Consequences already address);
   - sixth section C1 to C4, and the seventh and ninth sections' re-assertions: ADR-018's pair itself.
5. **ADV-2026-12-05-17 item 4:** the reviewer's two notes, on the two pre-run outputs §6 asks for and on how the environment file was made, are accepted as they stand; the rule for later timed runs is in the ruling as filed.
6. **The owner's-index update** of `kernel/README.md` (pointers only) follows as its own commit (§2 item 4); it is not in this one.
7. **The node is done,** with `{pr: 393}`. The verdict matter on a `docs/08` row is the advisor's, after these records (ADV-2026-12-05-15 item 9).
