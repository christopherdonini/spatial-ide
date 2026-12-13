*Filed by the custodian: the reviewer's read-only diagnosis of the engine test cancel::tests::an_in_flight_query_is_interrupted_not_merely_flagged, for the PLAN node engine-cancel-test-interrupt-reaches-prepare, at the REPORT PATH its brief named (ADV-2026-12-03-05 item 1, `state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-05-the-cancel-tests-diagnosis-starts-the-webview-form-drafted-only-c1s-timing-case-asked.md`). It read a checkout detached at main 0b4f4ace and ran nothing. It is no gate verdict and takes no gate-log row. The reviewer was dispatched as logged at 2026-12-03T08:04:06Z and its hand-back was received before 2026-12-03T08:10:07Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T08:03:48.678Z to 2026-12-03T08:08:52.323Z, 70 on claude-opus-5-5; its calls: Bash 66, Read 16, SubagentHandback 1; 33 of its calls name the main checkout only as the shell's starting folder. Its departures are its own last section. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 17010 bytes, sha256 817fe773059079a4c39be1d8e3a20b471aec6b88728e21837926431cb5b447a8. Its words are the reviewer's.*

---

DIAGNOSIS: engine-cancel-test-interrupt-reaches-prepare: test; reading confirmed; both failures one cause; run needed none

Reviewed: detached checkout D:/wt/read-1203c @ 0b4f4ace46c53870c814a5d50c9949d188d10d98 (main). `rev-parse HEAD` printed that hash and `status --porcelain` printed nothing, both before my first command and after my last. `engine/src/cancel.rs` has no diff between f7770e1a and main. Cargo.lock names duckdb and libduckdb-sys 1.10505.0, and the version is the same at 478d2222 and at main.

## 1. Each failure, from its log

**Failure 1.** Log D:/wt/a2save-logs/su-03-cargo-engine.log, lines 223 to 224. Verbatim:
`thread 'cancel::tests::an_in_flight_query_is_interrupted_not_merely_flagged' (37168) panicked at engine\src\cancel.rs:396:14:`
`called `Result::unwrap()` on an `Err` value: DuckDBFailure(Error { code: Unknown, extended_code: 1 }, Some("INTERRUPT Error: Interrupted!"))`
- The panic points at `engine/src/cancel.rs`, line 396, at 478d2222. That line is the `.unwrap()` on `conn.prepare("SELECT count(*) FROM range(0, 4000000000) t(i) WHERE i % 7 = 0")` (lines 394 to 396 at 478d2222).
- The lib result line (line 231) reads 212 passed, 1 failed. The run went on to the other binaries, which fits `--no-fail-fast`.

**Failure 2.** Log D:/wt-data/c1rd/rp-1203/rp-03-cargo-test.log, lines 235 to 236. Verbatim:
`thread 'cancel::tests::an_in_flight_query_is_interrupted_not_merely_flagged' (36916) panicked at engine\src\cancel.rs:514:14:`
`called `Result::unwrap()` on an `Err` value: DuckDBFailure(Error { code: Unknown, extended_code: 1 }, Some("INTERRUPT Error: Interrupted!"))`
- The panic points at `engine/src/cancel.rs`, line 514, at main (the same text as at f7770e1a). That line is the `.unwrap()` on the same `conn.prepare(...)` (lines 512 to 514 at main).
- The lib result line (line 242) reads 224 passed, 1 failed. Cargo stopped there.

**The passing re-run.** rp-05 (D:/wt-data/c1rd/rp-1203/rp-05-cargo-test-no-fail-fast.log) shows the test at line 131. Verbatim: `test cancel::tests::an_in_flight_query_is_interrupted_not_merely_flagged ... ok`. The lib result is 225 passed, 0 failed, in 3.83 s.

**Same statement.** Both panics are at the same statement of the same test, with the same message and column 14.
- I extracted the test body at both heads (lines 376 to 406 at 478d2222, lines 494 to 524 at main) and diffed them: they are identical.
- The +118 shift comes from code added above the test by the 2026-11-22 commits. That code is the `transition` mutex, the test-only `Seam`/`Seams` types, `PublishOnDrop`, the rewritten `cancel_inner`, and the seam helpers (lines 58 to 299 at main). 396 + 118 = 514.

## 2. The path (lines at main unless named)

**The test, step by step:**
- Line 499: `open_in_memory`.
- Line 500: a new token. Line 501: `t.attach(conn.interrupt_handle())`. The token is not cancelled, so `attach` stores the handle and raises nothing (lines 381 to 384).
- Lines 503 to 509: a canceller thread is spawned. It sleeps a fixed 120 ms and then calls `t.cancel()`.
- Lines 512 to 514: the test thread prepares the statement and unwraps the result.
- Line 515: `stmt.query_arrow([])`.
- Line 517: join the canceller.
- Lines 519 to 523: assert that `outcome` is an `Err` and that elapsed time is under 10 s.

**Who interrupts, when, on which handle.**
- The canceller thread calls `cancel()`, which calls `cancel_inner(true)` (lines 153 to 155).
- `cancel_inner` publishes `cancelled` under the `transition` lock (lines 188 to 214). It then calls `h.interrupt()` once on the stored handle (lines 215 to 223).
- That is duckdb-rs `InterruptHandle::interrupt` (duckdb-1.10505.0 `src/inner_connection.rs`, lines 307 to 315). It calls `duckdb_interrupt`, which reaches `ClientContext::Interrupt`. That function only sets the atomic `interrupted` (`duckdb/src/main/client_context.cpp`, lines 1189 to 1191, inside libduckdb-sys 1.10505.0's duckdb.tar.gz). It takes no context lock, so it can land while another thread holds the connection in prepare.
- No re-interrupter is spawned, because `in_execute` is false: the test never enters `execute_guarded` (line 230). The test therefore delivers exactly one interrupt, about 120 ms or more after the canceller thread first runs.

**What is in flight at that moment.** That depends only on how far the test thread has got. The two phases:

*Prepare.* duckdb-rs `Connection::prepare` (`src/lib.rs`, lines 535 to 537) leads to `InnerConnection::prepare` (`src/inner_connection.rs`, lines 135 to 155). It makes two calls:
- `duckdb_extract_statements`. This parses through `ClientContext::ParseStatements(const string&)` (client_context.cpp, lines 695 to 698), which neither clears nor checks the flag.
- `duckdb_prepare_extracted_statement` (`src/main/capi/prepared-c.cpp`, line 63). This reaches `ClientContext::Prepare(unique_ptr<SQLStatement>)` (client_context.cpp, lines 774 to 786), which does three things in order:
  - `InitialCleanup` clears the flag (line 781, and line 692).
  - `PrepareInternal` then calls `RunFunctionInTransactionInternal`. Because the connection is in auto-commit, that begins a transaction and clears the flag again (lines 1244 to 1249; the clear is line 1248).
  - It then runs `CreatePreparedStatementInternal`: binding and logical planning (lines 397 to 407), the optimizer (lines 432 to 436), and physical planning (lines 446 to 449).
- The optimizer checks the flag before every pass. `Optimizer::RunOptimizer` throws `InterruptException` when `context.IsInterrupted()` (`duckdb/src/optimizer/optimizer.cpp`, lines 94 to 97), and `optimizer.cpp` calls `RunOptimizer(OptimizerType::...)` 34 times.
- The exception is caught at client_context.cpp, lines 784 to 785, and becomes the prepared statement's error. Its text is `Interrupted!` (the `InterruptException` constructor sets the INTERRUPT type). This is the observed `INTERRUPT Error: Interrupted!`.

*Execution.* `query_arrow` calls `Statement::execute` and then `duckdb_execute_prepared` (duckdb-rs `src/raw_statement.rs`, lines 152 to 164). That goes to `PreparedStatement::Execute` (prepared-c.cpp, line 432), then `context->PendingQuery` (`src/main/prepared_statement.cpp`, line 132), then `PendingQueryPreparedInternal`. That function clears the flag once more through `InitialCleanup` (client_context.cpp, lines 808 to 816). After that, the pipeline executor checks the flag per chunk and at operator start (`src/parallel/pipeline_executor.cpp`, lines 193, 427 and 550), so the running query fails with INTERRUPT.

**What DuckDB does with the one interrupt, by when it lands:**
- **Before prepare, or during parsing, or before the transaction-begin clear inside prepare:** cleared at line 781 or line 1248. Prepare succeeds, and the execute-start clear runs too. With nothing re-raised, the query runs to completion, and the test would fail at line 519 ("an interrupt must fail the running query") or at lines 520 to 523. This is not observed.
- **During prepare, after line 1248 and up to the last optimizer pass's check:** prepare fails with INTERRUPT, and the `.unwrap()` at line 514 panics. Both failures are this case.
- **After the last optimizer check, during physical planning, or between prepare's return and execution start:** cleared by `PendingQueryPreparedInternal`. The query runs to completion and fails at line 519, as in the first case. The sibling test `an_interrupt_raised_after_prepare_is_cleared_when_execution_begins` pins this clear (lines 527 to 547), and it passed in all three logs. Not observed for this test.
- **During execution:** the query is interrupted, and the test passes.

**The advisor's reading checked:**
- Its first refuting condition does not hold: neither panic is at another line. Both are at the prepare's `.unwrap()`.
- Its second does not hold either: prepare can be interrupted, through `RunOptimizer`'s check.
- The reading is therefore confirmed, and reading narrows it. The interrupt landed inside prepare, after DuckDB's own transaction-begin clear and at or before the last optimizer pass's check. It did not land before prepare, because an interrupt there is cleared.

**What the test assumes, and whether anything makes it certain.**
- The test assumes the 120 ms sleep ends after the test thread has passed `PendingQueryPreparedInternal`'s clear, and before the 4 000 000 000-row scan finishes.
- Nothing makes that order certain. The only ordering device is the fixed sleep (line 506).
- The test does not use `execute_guarded`, so `is_executing` and the re-interrupter play no part. It treats any `Err` from prepare as a test-harness panic (`.unwrap()`), not as an outcome.
- The module's own header says an interrupt raised before execution begins is not guaranteed to reach the query (lines 12 to 20 at main; lines 12 to 20 at 478d2222). So does the `interrupt` field's doc (lines 45 to 53).

## 3. Verdict: test (set-up is only the trigger)

**Not product.** Every product caller that binds a token's handle and can have a cancel land during prepare reports the request as cancelled, not failed:
- **`stream::produce`.** The handle is bound at lease, in `lease_for_stream` (`engine/src/dataset.rs`, lines 2231 to 2238, at main). A prepare error is mapped through `classify` (`engine/src/stream.rs`, lines 1801 to 1803, at main). `classify` returns `EngineError::Cancelled` first whenever the token is cancelled (`engine/src/stream.rs`, lines 2636 to 2639, at main).
- **The guarded callers.** Each prepares inside the guarded closure, or binds only around the execute, and then overrides any result with `Cancelled` when the flag is set:
  - `cancellable`, `engine/src/dataset.rs`, lines 1692 to 1698, at main;
  - the identity scan, `engine/src/dataset.rs`, lines 2063 to 2073, at main;
  - `index.rs`, lines 335 to 343, at main, with the prepare inside `Self::scan`, lines 459 to 461;
  - `rowgroup.rs`, lines 345 to 352, at main;
  - `layout.rs`, lines 349 to 359 and 520 to 523, at main. Its curve-key prepare at line 450 runs before `attach` at line 452, so a cancel cannot interrupt that prepare at all, and the guard's step 2 catches it.
- **Why the override is sound.** `cancel_inner` publishes `cancelled` before it raises any interrupt (`engine/src/cancel.rs`, lines 188 to 223, at main; lines 133 to 145 at 478d2222). So an owner that sees DuckDB's INTERRUPT always finds `is_cancelled()` true.
- **On the wire.** The kernel maps `EngineError::Cancelled` to the code `cancelled` (`kernel/src/skp.rs`, line 2210, at main).
- No product caller is affected. The product's own pattern does not depend on where the interrupt lands.

**Test.** The fault is the test's assumed order. A fixed 120 ms sleep stands in for "the query is executing", and an unwrap turns the legitimate prepare-time outcome into a panic (lines 503 to 515 at main; lines 385 to 397 at 478d2222). The same cause can also fail the test at line 519 at main, by placing the single interrupt into one of DuckDB's two clears (see item 2). That case is reachable and not yet observed.

**Set-up.** Set-up explains only why the order broke on these two runs. Prepare of this statement against an opt-level-2 DuckDB normally takes far less than 120 ms (`Cargo.toml`, lines 66 to 69, at main, the same at 478d2222). A failure needs the test thread held for about 120 ms or more inside a step that normally takes milliseconds, which points to CPU starvation. Set-up alone does not explain the failures: no load can fail a test that waits on a real sign. That is why the verdict is test.

**Run needed: none.** Reading decides it. The panic location and the INTERRUPT text are only possible in the second window of item 2. Which load starved the thread is not decided by reading, and it does not change the verdict.

## 4. What the code already offers

These are the real signs of an execute in flight that the engine's code already has, named by lines with no fix designed:
- `CancelToken::is_executing()` (`engine/src/cancel.rs`, lines 346 to 348, at main). It reads `in_execute`, which `execute_guarded` sets at line 312 and clears through `WindowOpen` (lines 104 to 110, 314, 320). It is a documented instrument accessor whose test callers are named at lines 335 to 345.
- `test_support::cancel_when_executing` (lines 425 to 441). It spins on `is_executing()` and cancels the moment it is true. Tests in `dataset.rs` and `index.rs` already use it.

Two limits, as facts:
- `in_execute` turns true before the guard's step 2 and before the closure starts. It marks the guard's window opening, not DuckDB passing its own execute-start clear (client_context.cpp, line 812). No engine code signals that later point.
- Inside that window, the gap is covered by the re-interrupter that `cancel_inner` spawns when `in_execute` is true (lines 230 to 254). A cancel taken on that sign therefore also starts the re-interrupter.

## 5. Why it passes most of the time

- Normally prepare and the execute-start clear finish in a few milliseconds. The single interrupt then lands during the 4 000 000 000-row scan, which runs for well over 120 ms, and the pipeline executor's per-chunk check fails the query (pipeline_executor.cpp, lines 193, 427 and 550).
- A failure needs the test thread descheduled for about 120 ms between the canceller starting its sleep and the end of the optimizer.
- **Contention inside the process.** This comes from the suite itself:
  - the lib tests run in parallel;
  - each in-memory DuckDB defaults to `hardware_concurrency` worker threads (`duckdb/src/main/config.cpp`, lines 583 to 599);
  - this very test and others in the binary run large scans.
- **Contention from outside.** Both failing runs ran in a shared hold on the shared machine (tester report, item 3; run-part report, section 3).
- **Timing in the logs.** Lib-binary wall time was 8.67 s in su-03 and 5.23 s in rp-03, against 3.83 s in rp-05. This is consistent with more contention in the failing runs, but it is not proof.
- **rp-05** passed because, on that run, the timing fell in the execution window.
- **CI** passed at f7770e1a according to the run-part report, section 9, O-1. I did not read CI logs (they are not in this checkout). A CI runner without a co-tenant rarely starves a thread for 120 ms.
- **Other runs.** The plan node's summary records no earlier failure on main. Each passing run is the common case of the same race.

## Files read

- D:/wt/a2save-logs/su-03-cargo-engine.log
- D:/wt-data/c1rd/rp-1203/rp-03-cargo-test.log
- D:/wt-data/c1rd/rp-1203/rp-05-cargo-test-no-fail-fast.log
- In D:/wt/read-1203c at main:
  - engine/src/cancel.rs (whole)
  - engine/src/stream.rs (lines 1225 to 1300, 1760 to 1860, 2620 to 2650)
  - engine/src/dataset.rs (lines 1675 to 1705, 2050 to 2080, 2231 to 2260)
  - engine/src/index.rs (lines 325 to 345, 452 to 472)
  - engine/src/layout.rs (lines 340 to 362, 440 to 530)
  - engine/src/rowgroup.rs (lines 335 to 356)
  - kernel/src/skp.rs (lines 2205 to 2212)
  - Cargo.toml (profile sections)
  - Cargo.lock (duckdb entries)
  - engine/Cargo.toml (duckdb line)
  - governance/PLAN.yaml (node engine-cancel-test-interrupt-reaches-prepare)
  - state/consults/2026-11-30-a-second-save-is-announced-no-app-suites-at-478d2222-tester-report.md (grep plus item 3)
  - state/consults/gates/2026-12-03-text-id-reopen-with-a-recorded-declaration-build-gate-reviewer-run-part.md (sections 3 and 9)
- Through git show at 478d2222: engine/src/cancel.rs (whole), Cargo.toml (profile sections), Cargo.lock (duckdb entries).
- <profile>/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/duckdb-1.10505.0/src: inner_connection.rs, lib.rs, statement.rs, raw_statement.rs (the ranges cited above).
- <profile>/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/libduckdb-sys-1.10505.0: build_bundled_cc.rs (grep), and duckdb.tar.gz members read to stdout:
  - src/main/client_context.cpp
  - src/main/connection.cpp
  - src/main/capi/prepared-c.cpp
  - src/main/capi/duckdb-c.cpp
  - src/main/prepared_statement.cpp
  - src/optimizer/optimizer.cpp
  - src/parallel/pipeline_executor.cpp
  - src/main/config.cpp
  - a grep over all of src/ for interrupt checks

## Departures from the brief

- I read the DuckDB C++ source with `tar -tzf` and `tar -xzOf` on libduckdb-sys's duckdb.tar.gz, to stdout only, and extracted nothing to disk. tar is not on the brief's free list. All DuckDB line numbers are per-file lines inside that archive.
- The harness saved one long command output (`git show 478d2222:engine/src/cancel.rs`) to a tool-results file under <profile>/.claude/projects/..., and I read it back with Read. It is my own command's output, not a transcript or temp-folder file, but it lies outside the named read locations.
- Some Bash commands used `cd` into D:/wt/read-1203c before git or grep, instead of an explicit path argument. All of them stayed inside the checkout.
- I did not read CI logs. The CI pass at f7770e1a is cited from the run-part report.
- I ran no cargo, npm or node command, wrote no file, and took no hold.
