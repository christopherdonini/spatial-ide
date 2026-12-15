# The investigation node identity-scan-execute-window-cancel-test-failed-on-windows: the architect's read at ed67d12d, by reading only (ADV-2026-12-15-05 item 4): the cause not established by reading; one measurement named; a fix in the test

*Filed by the custodian. The architect's report (Opus), the read that ADV-2026-12-15-05 item 4 asks for, by reading only, in a detached checkout at ed67d12dc33a1db128696689dfa73dc6c5343586 (D:/wt/read-idscan-1215); not a gate. By the facts script its first call was at 2026-12-15T07:37:49.144Z and its last at 2026-12-15T07:42:46.440Z, on claude-opus-5-5 alone, its calls Grep 24, Read 22, SubagentHandback 1; the script lists no call into the main checkout. Received before 2026-12-15T07:43:41Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (12395 bytes, sha256 e7c2067a6f1a1c0246d882a6d8fbdc7362c2b37d393f1b446e548aa61a2f7602). It goes to the advisor before any form (-05 item 4). Its departures are in its own words under its heading for them.*

---

IDSCAN READ AT ed67d12d: cause not established; fix in test; files 1; measurement named: yes; sibling shares it: yes

Read at D:/wt/read-idscan-1215 @ ed67d12dc33a1db128696689dfa73dc6c5343586, reading only. This is not a gate verdict. Every statement is marked as read from the code (READ) or as my reasoning (REASONING).

## 1. What the first assertion needs to hold

- READ, engine/src/dataset.rs, the test `a_cancel_inside_the_identity_scans_execute_window_ends_the_admission_cancelled`:
  - The test writes 4,000,000 UBIGINT ids to a parquet file in the OS temp folder, named by the process id.
  - It starts the canceller thread with `cancel_when_executing(&cancel, &done)`.
  - It calls `admit_identity` on its own thread, then sets `done`, then joins the canceller. `saw_window` is what the join returns.
- READ, engine/src/cancel.rs, `test_support::cancel_when_executing`:
  - A spawned thread loops while `done` is false and its 60 s deadline has not passed.
  - On each pass it reads `token.is_executing()`. If that is true, it calls `token.cancel()` and returns true. Otherwise it calls `std::thread::sleep(1 ms)`.
  - It returns false when `done` is set first.
- READ, cancel.rs:
  - `is_executing` reads `Inner::in_execute`.
  - `execute_guarded` stores `in_execute = true` (step 1), checks `cancelled` (step 2), runs `f` (step 3), then clears the flag through `drop(window)` (step 4).
- READ, dataset.rs, `admit_identity`, native arm:
  - It calls `cancel.attach`, then `cancel.execute_guarded(|| { IDENTITY_VERIFICATION_SCANS.fetch_add; run_identity_scan(conn, &sql) })`.
  - `run_identity_scan` does the prepare (the bind of `read_parquet` reads the footer), `query([])` (the whole ungrouped aggregate `count(*), count(DISTINCT id), min, max, count(id)`), `rows.next()` and the gets.
- So `saw_window` is true only if one of the canceller's samples of `in_execute` lands between step 1 and step 4 of the identity scan's guard. That stretch is about the length of the prepare plus the full aggregate. The flag is set by the admitting thread and sampled by the canceller thread. Nothing orders the two threads.

## 2. The race

There is one, by construction (READ). The first assertion fails exactly when no sample lands inside the window. Possible contributors:

- (a) The window is short. The window is DuckDB's whole scan of 4M rows, run on all cores. The code states no lower bound on it and no invalidator for a missed window. Its length is REASONING: tens of ms on a 4-vCPU runner, with the file still in the OS cache. It is not read anywhere.
- (b) Thread start does not matter (READ). The canceller loops until `done`, and `done` is set only after `admit_identity` returns. A late start only matters if it spans the whole window.
- (c) Sleep overshoot (REASONING, not read). The 1 ms sleep can overshoot on Windows:
  - If the toolchain's `std::thread::sleep` falls back to the default timer, a sleep lasts about 15.6 ms. That leaves only a few samples in a window of tens of ms.
  - Recent Rust std uses high-resolution waitable timers where available. I did not read the toolchain version.
- (d) Scheduling (REASONING). The lib binary runs its 227 tests in parallel: the job log finished the binary in 4.63 s. Each in-memory DuckDB connection has its own worker pool. A runner can therefore be oversubscribed with CPU-bound threads. A canceller that has just woken waits in the ready queue behind them, and Windows Server's default quantum is long. Either of these can let the whole scan finish between two samples. Linux's scheduler favours a thread that has just woken, which fits the jobs on other OSes staying green. Reading cannot rank (c) against (d).
- (e) The window opens and closes at the points named in section 1 (READ). Nothing else holds `in_execute` true.
- Precedent (READ, governance/forms/engine/CANCEL-BEFORE-EXECUTE-PREREGISTRATION.md, Amendment 3, items 1 and 4):
  - T5, which samples `is_executing` the same way, failed on windows-latest because its window was too short.
  - The form records that T5 by its assertion alone cannot tell a missed window from its mutation, and treats a missed window as an invalid run.
  - The identity test carries no such invalidator.

## 3. Other explanations the code allows

- **E1: admission returns before the guard** (a type refusal, the session-tier arm, or the skip arm). Ruled out: the path is deterministic for the test's fixed schema, and the test passes on most runs and on every OS.
- **E2: `attach` fails.** Ruled out: the token is new, and `attach` refuses only when a handle is already bound.
- **E3: a cancel before step 2.** Ruled out (READ): only the canceller cancels, and only after it has seen the window. If it cancels, it returns true.
- **E4: the scan fails within microseconds inside the window.** For example, the prepare's bind could fail to open the freshly written file on Windows because another process holds it. The window would then close before any sample, and `admitted` would be `Err(Query(..))`.
  - Not excluded by reading.
  - Disfavoured by REASONING: the file is unique to the process, only this test uses the name, the same connection wrote it, and the COPY was unwrapped.
  - The first assertion's message does not print `admitted`, so the job logs cannot tell E4 from the race.
- **Telling them apart (READ):**
  - With `saw_window` false, `admitted` cannot be `Err(Cancelled)`.
  - `Ok(_)` means the scan ran to the end unobserved: the race.
  - `Err(Query(..))` means E4 or another scan error.

## 4. The cause

Reading cannot establish the cause of the two observed failures.

- What reading does establish:
  - The test's pass depends on an unordered race between a sleep-polling observer and a window as long as DuckDB's scan.
  - The product routes the scan through the window: `admit_identity`'s guarded closure calls `run_identity_scan`. So the shipped code is not shown to be defective.
- The race is the explanation the code supports. E4 is the one alternative reading cannot exclude.
- **The one measurement** settles both. On windows-latest, inside `cargo test --workspace` as CI runs it, record for every run of this test:
  - (i) `admitted` (its Debug form);
  - (ii) the wall time of the `admit_identity` call, an upper bound on the window;
  - (iii) on the canceller thread, its number of polls and the largest gap between consecutive polls, each poll stamped by `Instant`.
- Reading the results:
  - A failure with (i) = `Ok(_)` and (iii) ≥ (ii) is the race.
  - (i) = `Err(Query(..))` is E4.
  - Across the passing runs, (ii) against (iii) shows how close the race runs.
- These are printed facts, not a latency claim against docs/08.

## 5. What a fix would change

**The fix that addresses the race.** Move the observation onto the executing thread, at a point inside the statement's own code path:

- File: engine/src/dataset.rs.
- In `run_identity_scan`, between `prepare` and `query`, add a `#[cfg(test)]` thread-local hook. The test installs it.
  - The hook reads the token's `is_executing()` and calls `cancel()`.
  - The token reaches it through the test's closure; the product's signature is unchanged.
- The test asserts on what the hook recorded, in place of the canceller's sample.
- The test stops using `cancel_when_executing`.
- The first assertion's message should also carry `admitted`.

**Why it addresses the cause:**

- The flag is read on the thread that sets it, so the outcome no longer depends on a second thread's scheduling or the window's length.
- Unmutated, step 1 stores `in_execute = true` before `f` runs, so the hook reads true.
- Under the recorded mutation (scan outside the guard), it reads false. That is also by program order, so the mutation is killed every time instead of most times.
- The hook must sit inside `run_identity_scan`, not at the top of the guarded closure. At the top, the mutation that moves only the scan out would survive.

**The second assertion becomes deterministic too (READ):**

- When the hook cancels, `cancel_inner` raises the interrupt on the idle, prepared connection. It also spawns the re-interrupter, because `in_execute` is true.
- DuckDB clears the first interrupt when execution starts (H1). The re-interrupter re-raises every 10 ms.
- Either the query is interrupted (`Guarded::Err`, then `is_cancelled`, so `Cancelled`) or it finishes. If it finishes, step 4 returns `Guarded::Cancelled`.
- Either way the result is `Err(Cancelled)`. This path is the H1 case the guard exists for.

**Not a retry, a sleep, a longer timeout or a skip:**

- It removes the 1 ms sleep loop, and nothing is re-run or lengthened.
- A larger fixture would only lengthen the window. Under the human's message of 2026-11-22 item 1 that is a longer timeout in effect, and I do not recommend it.

**Product or test:**

- No code that ships changes.
- The hook is test-build code, but it sits inside the body of a product function in a product file.
- **Design question for the advisor (not decided here):** under the caller rule, a callback whose only caller is a test does not count. The precedent is cancel.rs's `#[cfg(test)]` seams in `cancel_inner`, "absent from the shipped build" (form §2.3, which I did not read). The form must say whether that precedent covers this hook.

**The other option, and why I reject it:** a rendezvous seam in `execute_guarded` at the window's open, in cancel.rs.

- It makes `saw_window` deterministic.
- It loses the recorded mutation: the guard can open around nothing and the outcome is still `Cancelled`.

**Sibling `a_cancel_inside_the_index_scans_execute_window_ends_the_build_cancelled` (index.rs):**

- It shares the cause: the same helper, the same unordered sample, the same first assertion.
- Its window is longer (READ): `Self::scan` also materializes 4M rows × 5 columns in a Rust loop inside the guard. So it is less exposed, and no failure of it is recorded.
- The same fix would put a hook in `SpatialIndex::scan` between `prepare` and `query_arrow`. That would make 3 files: dataset.rs, index.rs, and cancel.rs, where `test_support::cancel_when_executing` would lose its last callers.
- engine/tests/cancel_execute_window.rs (T5) samples the same way but cannot reach a hook from an integration test. It stays covered by its form's invalidator.

## 6. Files read, paths needed, departures

**Read** (all under D:/wt/read-idscan-1215):

- engine/src/dataset.rs: `cancellable`, `admit_identity`, `set_aside_outcome`, `run_identity_scan`, `lease_for_stream`, and the test module's first tests including the target.
- engine/src/cancel.rs: header, `Inner`, `Guarded`, `cancel_inner`, `execute_guarded`, `is_executing`, `attach`, `detach`, `is_bound`, `test_support`, and the tests through `a_cancel_after_execution_returns_is_seen_by_the_post_return_check`.
- engine/src/index.rs: the guard in `build_observed`, `scan`, and the sibling test.
- engine/tests/cancel_execute_window.rs.
- state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-09-…-item-15-goes-ahead.md (by Grep, whole).
- state/directives/2026-11-22-the-humans-message-the-idle-time-work-flaky-tests-are-findings-…-trial.md, its first 40 lines.
- governance/PLAN.yaml, the node.
- governance/MOVED.tsv, one Grep.
- governance/forms/engine/CANCEL-BEFORE-EXECUTE-PREREGISTRATION.md, Grep excerpts of §4/§5, Amendment 3 and §6.

**Paths needed and not given:**

- The Rust toolchain pin, which would settle the sleep resolution in 2(c).
- The form behind cancel.rs's seams "form §2.3", for the caller-rule precedent.
- engine/src/identity.rs `admit_column_type`. This was not needed: passing runs show it.

**Departures:**

- The comments name engine/CANCEL-BEFORE-EXECUTE-PREREGISTRATION.md. A Read at that path returned "Path does not exist". That was a tool error, not a check's refusal.
- I then located the form's current path by one Grep of governance/MOVED.tsv and read that form by Grep. Neither was named in the brief; both follow the comments' pointer.
- No git command, no Glob, and nothing outside the worktree.
- Quotation: the one verbatim span in this report is the test's message as it appears in the brief: "the identity scan never ran inside the execute window". The test's code reads the same. Everything else is paraphrase.

REPORT PATH: state/consults/2026-12-15-identity-scan-execute-window-cancel-test-on-windows-architect-read.md

No call was refused.
