# engine-cancel-first-interrupt-pinned-by-a-test: lead-data's read

*A read, not a ruling, not a form and not the human's words. Lead-data's read for the node engine-cancel-first-interrupt-pinned-by-a-test, under the advisor's rulings ADV-2026-12-03-07 item 2 (b) (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-07-the-cancel-fix-the-closures-own-signal-stands-the-first-interrupt-a-node-of-its-own.md`) and ADV-2026-12-03-17 items 2 and 3 (`state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-17-the-cancel-fix-goes-on-the-words-commit-two-items-to-the-first-interrupt-node.md`), read at the cancel fix's branch head 47adb348 and at main 21c54cf5 in detached read checkouts, and in the duckdb crate's source in the build cache on D:, read only. Filed by the custodian from lead-data's hand-back message, below the rule, with the two-space indent the harness adds removed (20591 bytes, sha256 dc499c79b3797e95617a489271a979a5b36d5b7ac2f09af08a06ac6926e5fecf); lead-data wrote no file and ran nothing. Received before 2026-12-03T16:29:18Z (date -u, the hold note). The path is the one the brief's REPORT PATH line gave. The read goes to the advisor, with its questions Q1 to Q6, before any form; by its item 6 the piece waits for PR 379's merge.*

---

READ: first interrupt pinnable; first assertion can tell the interrupt apart; deadline proposed: 60 s

Scope of this read: lead-data, read only. I ran nothing and wrote no file. Code is at D:/wt/cancelfix (47adb348) for engine/src/cancel.rs and at D:/wt/read-1203e (21c54cf5) for everything else. The duckdb crate source is duckdb-1.10505.0 in the cargo registry (D:/caches/cargo-registry/src/index.crates.io-1949cf8c6b5b557f/), the version main's Cargo.lock names. I did not read DuckDB's C++. Every C++ fact below is the reviewer's diagnosis (state/consults/2026-12-03-engine-cancel-test-interrupt-reaches-prepare-diagnosis-reviewer.md, item 2) or the crate's own tests, and is labelled where used.

## 1. Which cancels the first interrupt alone serves (ADV-2026-12-03-07 item 2 (b), first question)

**The mechanism** (engine/src/cancel.rs, `CancelToken::cancel_inner`):
- The call publishes `cancelled` under `transition`.
- It then raises `h.interrupt()` once on whatever handle the slot holds. This is the "first interrupt". It runs on every call, not only on the false-to-true transition.
- Only when `first && in_execute` does it spawn the re-interrupter. That thread sleeps REINTERRUPT_INTERVAL (10 ms) before each re-raise, and exits when `in_execute` is false or the slot is empty.
- `execute_guarded` sets `in_execute` only for the closure's duration. `WindowOpen`'s drop clears it before the function returns.
- `attach` and `detach` fill and empty the slot.

**Product callers of the guard and of attach.** All are in engine; `attach` and `execute_guarded` are pub(crate), so no kernel code calls either.
- `dataset.rs::cancellable` and the identity scan in `admit_identity`: attach, then the guard, then detach, back to back.
- `dataset.rs::lease_for_stream` with `stream.rs::produce`: attach at lease, on the caller's thread. Then prepare outside the guard. Then `stmt.stream_arrow` inside the guard. Then the fetch loop (`arrow.next()` under catch_unwind) outside the guard. The detach comes only after `produce` returns, in `stream_inner`'s producer closure.
- `index.rs` build (`Self::scan`: query_arrow and its chunk loop, both inside the closure).
- `rowgroup.rs` (`read_metadata` inside the closure).
- `layout.rs`: the clustered COPY is inside the guard. The curve-key scan prepares before attach, runs query_arrow inside the guard, and iterates the result after the guard and before detach.

**Kernel callers that reach `cancel_inner`** (through `CancelToken::cancel`):
- `skp.rs` `StreamRegistry::cancel` and `cancel_all_for_dataset` (redeemed stream tokens);
- `skp.rs` `OpenRegistry::cancel` (open-admission tokens);
- `lib.rs` `EngineCancel::cancel` (the data plane's SourceCancel);
- `bin/publish-bundle.rs`'s Ctrl-C handler;
- in engine, `BatchStream::drop` through `cancel_for_drop`.

**By window:**
- **W1, a cancel before attach.** The slot is empty, so the first interrupt does nothing. `attach`'s own interrupt is not latched. The stop comes from a flag check: `produce`'s check before prepare, or the guard's step 2. The first interrupt plays no part.
- **W2, bound but before the window opens.**
  - The stream's case: between `lease_for_stream` and `execute_guarded`, which includes prepare.
  - The other sites' case: the instant between attach and the `in_execute` store.
  - On an idle connection the interrupt is not latched, and DuckDB clears it at prepare or execution start (the module header; the test `an_interrupt_on_an_idle_connection_is_not_latched`).
  - During the stream's prepare it can fail prepare with INTERRUPT (diagnosis item 2), and `classify` returns Cancelled.
  - Without it, prepare completes and step 2 returns Cancelled. The outcome is the same and no query runs. The only cost is the prepare's own duration, and that prepare reads no file because the path is a bound parameter (`produce`'s comment).
  - So the first interrupt does not alone serve anything here.
- **W3, inside the window (`in_execute` true, first call).**
  - The first interrupt reaches the running query at once, unless it lands before DuckDB's clear at execution start.
  - Without it, the re-interrupter ends the query from its first turn: at least one REINTERRUPT_INTERVAL later, plus scheduling. This is "the time before the re-interrupter's first turn". It is a latency difference only, and the outcome does not change. The gate's M4 run (16 green) is consistent with this.
  - One exception (W3b): the OS refuses the re-interrupter's thread. `Builder::spawn`'s Err is discarded, and the code's own comment says, verbatim: "stopping then degrades to what an interrupt raised above alone does for this cancel". In that case the first interrupt is the only interrupt. It cannot be reached without a hook.
- **W4, after the window has closed while DuckDB is still executing on the bound connection. This is the window the first interrupt alone serves.**
  - It exists only in `produce`'s fetch loop. By the crate's source, `stream_arrow` runs `execute_streaming`, and each `arrow.next()` calls `duckdb_fetch_chunk`, which drives the streaming execution (duckdb `raw_statement.rs` `execute_streaming`; `executed_result.rs` `next_chunk`).
  - Here `in_execute` is false, so no re-interrupter exists. The first interrupt is the only interrupt.
  - With it, a fetch in flight fails (the pipeline executor's per-chunk check, diagnosis item 2), and `classify_fetch_panic` returns Cancelled. A cancel between fetches is latched into the next fetch: the crate's own test `statement.rs::test_streaming_step_surfaces_fetch_error_after_interrupt` raises the interrupt between two steps and asserts that the next step fails. The loop-top flag check also catches a cancel between fetches.
  - Without it, a cancel during a fetch waits until that fetch returns a chunk. For a selective, late-matching predicate, the whole non-matching rest is scanned inside one `next()`. `produce`'s fetch comment and the doc of `kernel/tests/skp_filter_cancellation.rs` both say so. That is ADR-004 amendment 2's defect in the smaller place the module header names.
  - It is the common case in the product. Every viewport, projected and publish stream spends most of its life in this loop, and the kernel cancels above (SKP cancel, close_dataset, a data-plane CANCEL, publish's Ctrl-C, an abandoned stream's drop) mostly land there.
  - Nothing pins it today, by reading. `kernel/tests/skp_filter_cancellation.rs::cancel_reaches_the_producer_during_a_late_matching_filtered_scan` checks only that the cancel is reached, never how long it took. Under M4 its scan of 2,000,000 features would finish, and the row loop's flag check would still stamp PRODUCER_CANCELLED. This is reading, not run; the gate ran M4 over `cancel::` only.
- **W5, after the window, still bound, with no DuckDB execution.** `layout.rs`'s curve-key loop iterates a query_arrow result, which by the crate's docs is materialized at execute. The between-chunk flag check stops it. The first interrupt plays no part. (`index.rs` iterates inside its closure, which is W3.)
- **W6, after detach.** The slot is empty, so nothing happens.

**Net:** the draft's first case (a cancel outside the guard's window) holds only for W4, the stream's fetch loop. Its second case (the time before the re-interrupter's first turn) is latency only. W3b is the one other case where the first interrupt is alone, and it cannot be pinned.

## 2. Whether a test can pin it with a red that is certain

**Candidate A (proposed): one thread, a cancel after the window closes, reached by the first interrupt alone.** A new test in cancel.rs's tests module, for example `a_cancel_outside_the_execute_window_is_reached_by_the_first_interrupt_alone`. It mirrors `produce`'s own shape:
- Open an in-memory connection, make a token, attach.
- Prepare `SELECT i FROM range(0, 4000000000) t(i)`.
- Run `stmt.stream_arrow([])` inside `execute_guarded` and match `Guarded::Ok(arrow)`. Any other outcome fails by name.
- Fetch once under catch_unwind and assert `Some`, so the stream is shown to be live.
- Record `Arc::strong_count(&t.inner)`, call `t.cancel()` on the test thread, and assert the count unchanged. This shows that no re-interrupter exists: the clone happens in the caller before the spawn.
- Fetch again under catch_unwind, at most K times (default K = 1024, a count and not a time). Assert that a fetch panics with DuckDB's interrupt text before the bound is reached and before the stream ends. Print the number of fetches it took; never assert on it.

Why its red under M4 (the first interrupt deleted) is certain and not timing-dependent:
- At the cancel, `in_execute` is false, because `execute_guarded` has returned. So `first && in_execute` is false and no re-interrupter is spawned.
- `attach` raised nothing, because the token was not cancelled when it attached.
- No other handle or thread exists.
- So under M4 nothing interrupts the connection. The range cannot error and cannot end within 1024 fetches (about 2.1 million of 4 billion rows). Every fetch returns `Some`, and the test fails at its bound by name.
- It uses no clock, no sleep and no second thread.

Its green rests on DuckDB surfacing the latched interrupt at a later fetch. The crate's own streaming test pins the very next step. The bound only absorbs chunks DuckDB may already have buffered, which its background threads can fill depending on timing. This is the reason for the bound (Q1).
- It reuses: `Guarded`, the token's own `attach`/`cancel`, and `t.inner` (the T3 test already reads it). It does not use signal or await_signal, since it has one thread. It does not call `is_executing`, so that accessor's caller list stays true.
- What it pins: the between-fetch, latched half of W4. The during-fetch half is the same DuckDB flag, read by the per-chunk check. That rests on reading (diagnosis item 2) and is named in the test's doc (item 3).
- It stays green under M3, because it never needs the re-interrupter. That shows the two pins are separate.

Rejected candidates:
- **B, two threads with the cancel during a fetch.** A no-output query blocks one `next()`, and a canceller cancels on a signal. Under M4 the fetch never returns, so the test needs a watchdog. Its green also needs the cancel to land before the scan ends, and a starved canceller turns that into a false red under load: the race this lineage removes.
- **C, the refused re-interrupter thread (W3b).** It cannot be forced without a product hook.
- **D, the latency before the re-interrupter's first turn (W3).** It is only observable as a clock assertion against REINTERRUPT_INTERVAL. That is timing, and the class docs/08 and ADR-018 keep apart.

## 3. Where the property rests on reading

A test can pin it, so no KNOWN-LIMITATIONS entry is needed. The residuals that stay on reading belong in the new test's doc comment, which is inside the scope. Drafted words for the advisor (mine, not a quote):

"What this test does not pin, by reading only: a cancel that lands while a fetch is already in flight is reached by the same flag, through DuckDB's per-chunk check (the reviewer's diagnosis of 2026-12-03, item 2); a cancel inside the execute window without the first interrupt is still ended by the re-interrupter, from its first turn, a latency difference only; and an OS that refuses the re-interrupter's thread leaves the first interrupt alone inside the window, which no test can force without a hook in the product."

## 4. ADV-2026-12-03-17 item 2, the first assertion

- **By kind: no.** On prepare and execute, the crate builds the error through `error.rs::result_from_duckdb_result`, then `result_from_duckdb_state(code, message)`, with `code` being the C API's generic DuckDBError. So the kind is the same for every DuckDB failure. The diagnosis's logs show `Error { code: Unknown, extended_code: 1 }` for the interrupt. Only the error_data path (`duckdb_failure_from_error_type`) carries a typed error, and the query path does not use it.
- **By text: yes.** `Display` for `DuckDBFailure(_, Some(s))` writes `s`, DuckDB's own message.
  - The crate's own `lib.rs::tests::test_interrupt` asserts, verbatim: `assert!(result.is_err_and(|err| err.to_string().contains("INTERRUPT")));`
  - The text observed on Windows at prepare (diagnosis item 1) was `INTERRUPT Error: Interrupted!`.
- **Proposed predicate:** `matches!(&outcome, Guarded::Err(e) if e.to_string().contains("INTERRUPT"))`, with the message unchanged.
- **Certain on each CI platform?** The CI matrix (.github/workflows/product-ci-rust.yml) is windows-2022, ubuntu-24.04 and macos-latest. The text is generated by DuckDB's bundled C++ from a fixed exception type and message, with no OS or locale text in it. So it is the same on all three by reading. It has been observed on Windows only.
  - An unrelated error fails the predicate, and so would a DuckDB upgrade that changed the text. Both fail by name, the same stance as `an_interrupt_on_an_idle_connection_is_not_latched`.
- **Its certain red, M5:** the closure calls `query_begun()` and then returns `Err(duckdb::Error::QueryReturnedNoRows)` without running the query. The old any-Err predicate passes this; the new one is red at the first assertion whatever the cancel's timing, because the closure never touches DuckDB.
- **Cost:** about 2 changed lines in the assertion, plus about 3 doc lines for M5. Roughly 5 by §21c.

## 5. ADV-2026-12-03-17 item 3, the test with no deadline

- **The proposal:** `the_re_interrupter_exits_when_the_execute_window_closes` gets a watchdog in the module's `held()` form, with no sleep:
  - A channel `(done_tx, done_rx)`.
  - A watchdog thread holding a second `conn.interrupt_handle()` and a `fired` flag. It calls `done_rx.recv_timeout(TEST_LIVENESS_DEADLINE)`. Only on `Timeout` does it set `fired` and interrupt. On a send or a disconnect it exits early, so a green test leaves no thread waiting out the deadline.
  - After `execute_guarded` returns, `drop(done_tx)` and join the watchdog.
  - Assert `!fired`, named ("the re-interrupter must end the query before the liveness watchdog does"), before the existing assertions.
- **What is unchanged:** the later `until_live` already ends by name at the same deadline.
- **What it reuses:** `TEST_LIVENESS_DEADLINE`, the `recv_timeout` form in `held()`, and the `fired` pattern from `a_cancel_landing_before_execution_begins_is_re_raised_once_it_has`. It adds no new helper or constant.
- **Proposed bound: 60 s**, the module's own `TEST_LIVENESS_DEADLINE`.
  - Green ends at the re-interrupter's first turns, milliseconds.
  - Reusing the constant brings no new number to justify. It is the bound the sibling watchdog and `await_signal` already use, and it sits well inside a 300 s single-test run.
- **Its certain red:** under M3, the watchdog ends the query at about 60 s, and the test fails at `fired` by name instead of running to the run's bound.
- **Cost:** about 16 inserted lines and about 3 doc lines.

## 6. The shape of the piece (lead-data's proposal for the advisor to rule on)

- **Forms:** one five-line form, with the reviewer alone (ADV-2026-11-16-06 item 2 (b)).
  - It is tests only, in one module. cancel_inner, execute_guarded, attach, the re-interrupter, REINTERRUPT_INTERVAL and every product caller stay byte-identical, so none of item 2 (a)'s grounds apply.
  - The worker is worker-high (concurrency and cancellation, ADV-2026-11-18-02 item 2 (a)).
  - Two forms would claim the same file and the same tests module for no gain.
- **Files:** engine/src/cancel.rs, the `#[cfg(test)] mod tests` only. Plus, by default, one line of engine/README.md's owner's index, the Cancellation row's new pin (Q3).
- **Lines by §21c, estimated:**

| Part | Lines |
|---|---|
| Candidate A, test and doc | ~50 |
| Item 4 | ~5 |
| Item 5 | ~20 |
| Rewrite of the PR 379 doc comment's M3 and M4 clauses | ~13 |
| Index line | 2 |

  The rewrite is needed because after this piece those clauses ("pinned by no test here"; "has no watchdog and ran on to the run's bound, so M3 is run one test at a time") are false. About 90 lines in all. Declare a budget of at most 125, under 150 lines and 8 files.
- **Order:** it waits for PR 379's merge and is based on main after it, because it changes the same test and its doc comment (rule (00)).

**Mutations and the red each must show:**

| Mutation | Change | Expected result | Run and bound |
|---|---|---|---|
| M4 | cancel_inner's first interrupt deleted | A red at its bound by name; the rest of the module green, as recorded | `cancel::` module run, 1200 s (includes the rebuild) |
| M5 | the changed test's closure returns `Err(QueryReturnedNoRows)` | Red at the first assertion | Module run, 1200 s |
| M3 | the re-interrupter's spawn deleted | The T3 test red at `fired` at about 60 s; `a_cancel_landing_…` red at its own `fired` as before; A green | Module run as a whole, 1200 s; no test should now run past about 60 s |
| M2 (re-run) | the closure signals after `query_arrow` returns | Red at the changed first assertion, about 22 s of full scan | Module run, 1200 s |

- **Head runs:** the engine lib tests, 1200 s for the run that builds and 300 s once built. Single-test runs, if any, 300 s each.
- **Every run:** at its bound the agent stops its own run and reports it as it fell (ADV-2026-12-03-14 item 13).

## Questions for the advisor (lead-data's default in brackets)

- Q1. In candidate A, should the fetch after the cancel be a bounded drain of at most 1024 fetches, or the strict "the very next fetch fails" form, as the crate's own test does? [Bounded drain: the red is equally certain, and green does not depend on DuckDB's buffering.]
- Q2. Which text predicates? Item 4 `contains("INTERRUPT")` and A `contains("Interrupted")`, each the crate's own predicate on that path; or one exact `"INTERRUPT Error: Interrupted!"` for both. [The crate's per-path predicates.]
- Q3. Does the owner's-index line for A go in the same PR (2 files)? [Yes, drafted by lead-data at the closing.]
- Q4. Should item 4's predicate also go on the two sibling `Guarded::Err(_)` assertions (T2, T3)? [No: outside ADV-2026-12-03-17 item 2.]
- Q5. Should the sibling T2's sleep watchdog be converted to the `recv_timeout` form? [No: its sleep is a deadline, not an ordering, and it is green.]
- Q6. Once item 5 is merged and M3's module run ends by name, does ADV-2026-12-03-17 item 3's interim "one test at a time" rule for `cancel::` lapse? [Yes, for this module, after that run; yours to rule.]

## Every file read

- D:/wt/cancelfix: engine/src/cancel.rs (whole).
- D:/wt/read-1203e:
  - engine/README.md (owner's index) and kernel/README.md (owner's index);
  - state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-07-…md and …-adv-2026-12-03-17-…md (whole);
  - state/consults/gates/2026-12-03-engine-cancel-test-interrupt-reaches-prepare-gate-at-9d92f07d-reviewer.md (whole);
  - state/consults/2026-12-03-engine-cancel-test-interrupt-reaches-prepare-diagnosis-reviewer.md (whole);
  - governance/forms/engine/ENGINE-CANCEL-TEST-INTERRUPT-REACHES-PREPARE-PREREGISTRATION.md (whole);
  - engine/src/dataset.rs (`cancellable`, the identity scan's guard, `lease_for_stream`, `probe_schema`);
  - engine/src/stream.rs (`BatchStream::drop`, the stream entry points, `stream_inner`'s producer spawn, `produce`, `classify`, `classify_fetch_panic`, two stream tests);
  - engine/src/index.rs (the build's guard, `scan`);
  - engine/src/layout.rs (the clustered COPY, the curve-key scan);
  - engine/src/rowgroup.rs (the metadata guard);
  - kernel/src/skp.rs (`StreamRegistry::cancel`, `cancel_all_for_dataset`, `OpenRegistry`);
  - kernel/src/lib.rs (`open_engine_stream`, `EngineCancel`);
  - kernel/src/bin/publish-bundle.rs (the Ctrl-C handler);
  - kernel/tests/skp_filter_cancellation.rs (whole);
  - .github/workflows/product-ci-rust.yml (the runner choice and the matrix);
  - Cargo.lock (the duckdb entries);
  - Grep only: engine/tests and kernel/tests for cancel and interrupt.
- duckdb-1.10505.0 crate source: src/raw_statement.rs (whole), src/error.rs (whole), src/arrow_batch.rs (whole), src/executed_result.rs (`step`, `next_chunk`, `check_result_error`), src/statement.rs (`query_arrow`, `stream_arrow`; the streaming-interrupt test by Grep), src/inner_connection.rs (`prepare`, `InterruptHandle`), src/lib.rs (`interrupt_handle`, `tests::test_interrupt`).

No report file was written, as the brief asks, so I give no sha256; the custodian hashes the file on filing.

REPORT PATH: state/consults/2026-12-03-engine-cancel-first-interrupt-pinned-by-a-test-lead-data-read.md
