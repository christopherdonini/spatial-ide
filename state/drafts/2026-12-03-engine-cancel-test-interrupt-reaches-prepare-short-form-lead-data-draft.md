*Filed by the custodian: lead-data's draft of the five-line form of the PLAN node engine-cancel-test-interrupt-reaches-prepare, at the REPORT PATH its brief named. A draft only: no form is committed from it until the advisor answers the questions sent with it (ADV-2026-12-03-06 item 3 governs the class). Lead-data read a checkout detached at main 21f92569 and ran nothing. It was dispatched as logged at 2026-12-03T08:32:23Z and its hand-back was received before 2026-12-03T08:41:26Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T08:32:18.839Z to 2026-12-03T08:40:13.074Z, 42 on claude-opus-5-5; its calls: Glob 6, Grep 24, Read 30, SubagentHandback 1; none names the main checkout. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 22325 bytes, sha256 dbe9e6e19bc1941efaf853b36e79067914ab77d4bf31323e1aa4c573a83c2b94. Its words are lead-data's.*

---

## Summary
1. The fault is in the test. A fixed 120 ms sleep places the test's only interrupt, and nothing re-raises it. Under load it landed inside prepare and the unwrap panicked. Two other windows, both cleared by DuckDB and both reachable, have not been seen yet.
2. The change: prepare first, then run the query inside `CancelToken::execute_guarded`. The closure signals as its first act, and the canceller thread cancels only after it receives that signal. So no cancel can reach prepare or the guard's step 2, and the re-interrupter covers DuckDB's clear at execution start. The assertion becomes `Guarded::Err`.
3. Class: none of ADV-2026-11-16-06 item 2 (a)'s grounds applies. This is a test in one module, so the five-line form and the reviewer alone (item 2 (b)). The worker is worker-high under ADV-2026-11-18-02 item 2 (a). No product line changes.
4. Scope: 1 file, `engine/src/cancel.rs`, only this one test. Budget is 80 or fewer changed lines. There are three mutations.
5. One question (Q1) should be settled before the form is committed. After the change, the test no longer pins `cancel_inner`'s first interrupt on its own.

## 1. The cause
Paraphrase of `state/consults/2026-12-03-engine-cancel-test-interrupt-reaches-prepare-diagnosis-reviewer.md`, item 2. The test never enters `execute_guarded`, so `in_execute` stays false and `cancel_inner` raises exactly one interrupt, after the canceller's fixed sleep. Where that interrupt lands decides the outcome:
- **(a) Before prepare, during parsing, or before prepare's transaction-begin clear.** DuckDB clears it, the query runs to completion, and the test would fail at its `is_err` assertion. Reachable; not observed.
- **(b) Inside prepare, after that clear and up to the last optimizer check.** The optimizer throws INTERRUPT and the unwrap of prepare panics. Both observed failures are this case (478d2222, log su-03; f7770e1a, log rp-03).
- **(c) After the last optimizer check, or between prepare's return and the start of execution.** DuckDB's clear at execution start (in `PendingQueryPreparedInternal`) removes it, the query completes, and the test would fail at `is_err`. Reachable; not observed. The sibling test `an_interrupt_raised_after_prepare_is_cleared_when_execution_begins` pins this clear.
- **(d) During execution.** The test passes. This is the common case.

Item 3 of the diagnosis: load (CPU starvation on the shared machine) only triggers the failure. The cause is that the sleep is the test's only ordering device.

## 2. The change
- **Prepare runs before any canceller exists.** The token is not cancelled and `attach` raised nothing, so no interrupt can exist during prepare. Windows (a), (b) and the prepare part of (c) become unreachable.
- **The query runs inside `t.execute_guarded`.** That is the path every product caller takes (diagnosis item 3). The closure's first act calls the tests module's existing `signal()` action, and then it calls `stmt.query_arrow([])`. The canceller thread blocks in the existing `await_signal` until that signal arrives, then calls `t.cancel()`. This replaces the sleep.
- **Why the engine's own sign alone does not serve.** That sign is `is_executing()`, used through `test_support::cancel_when_executing`, as `dataset.rs` and `index.rs` do. Item 4's first limit is that `in_execute` turns true before the guard's step 2. A cancel taken on it can therefore land before step 2, and the guard returns `Guarded::Cancelled` without running the query.
  - The `dataset.rs` and `index.rs` precedents accept that, because they assert `EngineError::Cancelled` either way.
  - This test cannot accept it. `Guarded::Cancelled` means either "never ran" or "ran to completion with the flag set", and the second is the very case the test's name excludes.
  - The closure's own signal comes strictly after the `in_execute` store and after step 2, and `in_execute` is cleared only after the closure returns. So at the cancel the engine's sign is true as well.
- **What covers the remaining limit.** `in_execute` turns true before DuckDB's own clear at execution start, and no engine code signals that later point. Because the window is open, `cancel_inner` (a first cancel with `in_execute` true) starts its re-interrupter. That thread re-raises every `REINTERRUPT_INTERVAL` while the window is open and the handle is bound, so the first re-raise after DuckDB's clear reaches the running query. A cancel during execution is reached by the first interrupt.
- **Result.** Every window in item 2 is either unreachable or covered: (a), (b) and the planning part of (c) by construction; the rest of (c) by the re-interrupter; (d) by the first interrupt.
- **No retry, sleep, longer bound or skip.** The canceller's wait is `await_signal`'s, bounded by the module's existing `TEST_LIVENESS_DEADLINE` only so that a failure ends by name rather than hanging.
- **What stays the same.** The query text and the 10 s elapsed assertion are unchanged. The timer's start moves to just before `execute_guarded`, which tightens the bound and does not loosen it.
- **Does it still assert its name?** Yes, more strictly. `matches!(outcome, Guarded::Err(_))` passes only when the query's own execution ended in an error. Both wrong outcomes fail it: a query never run, and a query that completed with the flag set (`Guarded::Cancelled` / `Guarded::Ok`).
- **Product lines:** none must change.
- **Residuals.** Each of these fails the test by name and never passes it wrongly:
  - a canceller starved for the whole scan;
  - the canceller or re-interrupter starved past the unchanged 10 s bound;
  - the OS refusing the re-interrupter's thread (`cancel_inner`'s own comment). The test then rests on the one interrupt and fails if that interrupt lands before DuckDB's clear.
- **Coverage shift (Q1).** The old test, in its common case, was the only test in this module that would turn red, every time, if `cancel_inner`'s first `h.interrupt()` were deleted. On the guarded path the re-interrupter ends the query without that interrupt, at most about `REINTERRUPT_INTERVAL` later. By reading, I found no other engine test that would turn red under that deletion. I did not survey every suite, and I ran nothing.

## 3. The class (ADV-2026-11-16-06 item 2 (a))
- **Wire:** no. No SKP message, field or code is touched.
- **ADR:** no. ADR-004 amendment 2 and ADR-018 are only cited in the test's comment, and the comment is unchanged.
- **CRS:** no.
- **Concurrency, cancellation or undo classes:** no.
  - `cancel_inner`, `execute_guarded`, `attach`, the re-interrupter and every product caller stay byte-identical.
  - A test-only change in a cancellation test does not meet this ground. Item 2 (a) puts in the full form a change to how the shipped build runs concurrently or cancels, and item 2 (b) puts tests in the short form. This change alters the order one test relies on, not any order the product keeps.
  - The doubt is Q1. If the custodian or advisor reads the coverage shift as touching a property under test, the piece is full ("in doubt, full"), and the form below is not used.
- **Security:** no.
- **Persistence:** no.
- **Data-state words:** no. Nothing is shown to a user.
- **Seams:** no. One module, one file.
- **Over 260 lines:** no. The budget is 80 or fewer.
- **§21c:** under 150 lines and under 8 files.

## 4. The scope
- **File:** `engine/src/cancel.rs`, only `tests::an_in_flight_query_is_interrupted_not_merely_flagged`: its body, plus a new doc comment above it holding the recorded mutations.
  - The test reuses the tests module's existing `signal`, `await_signal` and `Guarded` unchanged.
  - My draft estimate is about 40 to 50 changed lines.
- **Budget:** 80 or fewer changed lines by §21c's counting (insertions plus deletions, comments and tests counted), the form excluded.
- **Blocked on sight:**
  - any other file;
  - any line of `cancel.rs` outside that test and its doc comment;
  - a sleep, retry, repeat, `#[ignore]` or raised bound;
  - any change to the query text or to the 10 s bound;
  - a new helper, pub item, dependency or feature;
  - `engine/src/dataset.rs`, `engine/src/index.rs`, `engine/README.md`, `KNOWN-LIMITATIONS.md`, `kernel/`, `protocol/`, `Cargo.toml`, the lockfile and CI workflows.
- **Other files:** none needed.
  - The test does not call `is_executing`, so that function's caller list in its doc stays true.
  - The engine owner's index pins no pointer to this test.
  - No preregistration names the test: by grep outside `state/`, only `PLAN.yaml`, the queue and two frontends forms do.
  - The custodian's 2026-12-03 check (every open PR and no-PR branch holds `cancel.rs` as main does) therefore covers the whole scope.

## 5. Tests and mutation
- **Test:** the changed `tests::an_in_flight_query_is_interrupted_not_merely_flagged`.
- **How the fix is shown.** Load cannot make this race go red on demand, so three things are shown instead:
  - (i) **By reading**, the reviewer checks the order. Prepare returns before the canceller is spawned. The cancel happens after the signal is received over the channel. The signal is sent after `execute_guarded`'s `in_execute` store and after its step 2.
  - (ii) **The earliest landing point** the new order allows (inside the open window, before `query_arrow` starts) is exactly the deterministic case of `tests::a_cancel_landing_before_execution_begins_is_re_raised_once_it_has`. That test passes on main unchanged.
  - (iii) **The mutations below** show the new assertions refuse each wrong outcome every time.
  - There is no sleep and no retry anywhere in this. The lib tests pass at the head.
- **Mutations** (each is reverted after it is observed):
  - **M1 (no cancel lands before the window).** The test thread calls `t.cancel()` just before `execute_guarded`. Step 2 returns `Guarded::Cancelled` and drops the closure without calling the signal action, so the signal is never sent. `await_signal` panics on the disconnect, and the test fails at `canceller.join().unwrap()`.
  - **M2 (interrupted, not merely flagged).** The closure signals only after `query_arrow` returns. The query completes and the cancel comes afterwards, so the outcome is `Guarded::Ok` or `Guarded::Cancelled`, and the test fails at its `Guarded::Err` assertion. If the full scan outlasts `TEST_LIVENESS_DEADLINE`, it fails at the join instead. The record says which was observed.
  - **M3 (the re-interrupter covers DuckDB's clear at execution start).** In `cancel_inner`, delete the re-interrupter's spawn. The sibling `tests::a_cancel_landing_before_execution_begins_is_re_raised_once_it_has` then fails at its `fired` assertion, after its watchdog ends the query. The changed test goes red under M3 only when the one interrupt lands before that clear, which no run can force, and the record says so.

## 6. The form's text

````
# engine/src/cancel.rs: the in-flight cancel test cancels only once the guarded closure that runs its query has begun — five-line short form (`AUTONOMY.md` §21d)

Committed before any code, per the short-form discipline; append-only once committed.
- **The node:** the PLAN node engine-cancel-test-interrupt-reaches-prepare, status ready, budget 60. The finding is ADV-2026-11-30-05 item 2 (S3, a piece of its own; the fix waits for a real sign that the query is running and names the cause). Its diagnosis is the reviewer's read-only consult of 2026-12-03 (`state/consults/2026-12-03-engine-cancel-test-interrupt-reaches-prepare-diagnosis-reviewer.md`), started by ADV-2026-12-03-05 item 1: the fault is in the test, a fixed sleep being its only ordering device (its item 2); the product's callers report a cancel that lands in prepare as cancelled (its item 3).
- **Why now:** the test failed twice under load on the shared machine, at 478d2222 and at f7770e1a, each time at the unwrap of prepare with DuckDB's INTERRUPT error (the node's summary); every engine suite run in a hold can redden on the same race until it is fixed. The diagnosis is filed and needed no run.
- **Its class:** the five-line form and the reviewer alone (ADV-2026-11-16-06 item 2 (b)): a test, in one module.
  - None of item 2 (a)'s grounds: no wire, no ADR, no CRS; no concurrency, cancellation or undo class of the shipped build changes (cancel_inner, execute_guarded, attach, the re-interrupter and every product caller are byte-identical; what changes is the order of one test's two threads); no security; no persistence format; nothing the app tells a user; no seam; not over 260 lines.
  - It is under 150 lines and 8 files (§21c).
  - Its worker is worker-high (ADV-2026-11-18-02 item 2 (a)): the form names concurrency and cancellation, the order of a cancel from another thread against the guard's window, DuckDB's own clears and the re-interrupter.
- **Its heavy runs:** the engine crate's lib tests, at the head and once for each mutation, and the engine crate's tests once at the final candidate, each in one Bash call inside the custodian's machine hold; the engine target on D:, a build started only with room under the custodian's current rule for D:. No build of this piece starts while a tester's series holds the machine. M2's run lasts as long as the full scan of the test's query.
- **Merge:** a test-only change in one module, on main as its base, by the advisor's merge check.
- **Rule (00) at this commit:** no open pull request may touch engine/src/cancel.rs except in a region disjoint from this form's, each form naming its regions (ADV-2026-11-16-06 item 4); the custodian checks by gh over every open pull request at this commit. On 2026-12-03 the custodian checked that every open pull request and every branch without one holds engine/src/cancel.rs byte for byte as main does. No protocol/ path is touched.
- **The records:** the custodian keeps the PLAN node on main. The branch carries no PLAN file and no generated file.

```
Authority: PLAN node engine-cancel-test-interrupt-reaches-prepare; the advisor's rulings ADV-2026-11-30-05 item 2 and ADV-2026-12-03-05 item 1; the reviewer's diagnosis of 2026-12-03, state/consults/2026-12-03-engine-cancel-test-interrupt-reaches-prepare-diagnosis-reviewer.md, items 2 to 4; reuse index: No prior art recorded for "cancel test waits for a running query before interrupt". Research it before planning an implementation. (tools/reuse.mjs in the read-only reuse clone at 89bbac37, exit 1, run by the custodian on 2026-12-03).
Scope: at most 1 file: engine/src/cancel.rs, only the test tests::an_in_flight_query_is_interrupted_not_merely_flagged, its body and a new doc comment above it recording its mutations; it uses the tests module's signal, await_signal and Guarded unchanged. Declared line budget <= 80 changed lines in the merged diff by §21c's counting (insertions plus deletions, comments and tests counted), this form excluded. Block on sight: any other file, engine/src/dataset.rs, engine/src/index.rs, engine/README.md, KNOWN-LIMITATIONS.md, kernel/, protocol/, a Cargo.toml, a lockfile or a CI workflow among them; any line of engine/src/cancel.rs outside that test and its doc comment, the module header, cancel_inner, execute_guarded, is_executing and its doc, attach, detach, REINTERRUPT_INTERVAL, test_support, the tests module's helpers and every other test among them; a sleep, a retry or repeat, an ignore attribute or a raised bound; any change of the test's query text or of its 10 s elapsed bound; a new helper, pub item, dependency or feature.
Change: the test prepares its statement before any canceller exists, then runs query_arrow inside CancelToken::execute_guarded, the path every product caller takes; the closure's first act is the signal action of the tests module's signal helper, and the canceller thread cancels only once await_signal has received it, in place of the fixed 120 ms sleep. So no cancel can reach prepare or the guard's step 2 (the diagnosis's item 2: the windows before and inside prepare, physical planning included, become unreachable); at the cancel in_execute is true, since the closure is running, so cancel_inner starts its re-interrupter, which re-raises for as long as the window is open and so covers a cancel landing before DuckDB's own clear at execution's start (the limit of the diagnosis's item 4); a cancel during execution is reached by the first interrupt. The timer starts just before execute_guarded. The first assertion's predicate becomes matches!(outcome, Guarded::Err(_)): the query's own execution ended in an error, and Guarded::Cancelled, a query never run or one run to completion with the flag set, fails it. Unchanged: the query text, the 10 s elapsed assertion, both assertion messages, the attach. No retry, sleep, longer bound or skip (ADV-2026-12-03-05 item 1); the canceller's wait is await_signal's, bounded by the module's TEST_LIVENESS_DEADLINE only so that a failure ends by name.
Tests+mutation: one changed test, engine/src/cancel.rs, tests::an_in_flight_query_is_interrupted_not_merely_flagged, its doc comment recording each mutation as observed. A race cannot be made red on demand against the unchanged code; shown instead: by reading, the order (prepare returns before the canceller is spawned; the cancel follows the signal's receipt, which follows the send inside the closure, which follows execute_guarded's in_execute store and step 2), checked by the reviewer; the earliest point the new order lets the cancel land, in the open window before query_arrow begins, is the deterministic case of tests::a_cancel_landing_before_execution_begins_is_re_raised_once_it_has, unchanged and green on main; and the mutations, each reverted. M1 (no cancel lands before the window): the test thread calls t.cancel() just before execute_guarded; step 2 returns Guarded::Cancelled without running the closure, the signal is never sent, and the test fails at canceller.join() with await_signal's panic. M2 (interrupted, not merely flagged): the closure signals only after query_arrow returns; the query runs to completion before the cancel, the outcome is Guarded::Ok or Guarded::Cancelled, and the test fails at its Guarded::Err assertion, or at canceller.join() with await_signal's panic if the full scan outlasts TEST_LIVENESS_DEADLINE; the record says which was observed. M3 (the re-interrupter covers DuckDB's clear at execution's start): in cancel_inner, the re-interrupter's spawn deleted; tests::a_cancel_landing_before_execution_begins_is_re_raised_once_it_has fails at its fired assertion once its watchdog ends the query; the changed test is red under M3 only when the one interrupt lands before that clear, which no run can force, and the record says so. Green at the head: the engine crate's lib tests.
Out-of-scope: ADR none -- ADR-004 amendment 2 and ADR-018 are cited by the test's unchanged comment; security none; wire none; guarantee none touched -- cancel_inner, execute_guarded, attach, the re-interrupter, REINTERRUPT_INTERVAL, test_support and every product caller are byte-identical, and the test still asserts what its name states, now on the guarded path every product caller takes; CRS none; persistence format none; named and left: the test no longer tells apart which interrupt ends the query, so deleting cancel_inner's first interrupt alone no longer reddens it (the re-interrupter ends the query without it); a canceller starved for the whole scan or past the 10 s bound, and an OS that refuses the re-interrupter's thread, each fail the test by name and never pass it; the module header and is_executing's doc, which this test does not call; the other tests of the module; KNOWN-LIMITATIONS; the engine owner's index.
```
````

## Question for the custodian (settle before the form is committed)
**Q1.** After the change, deleting `cancel_inner`'s first interrupt no longer turns this test red (the re-interrupter ends the query about `REINTERRUPT_INTERVAL` later). By reading, I found no other test that would turn red; I did not survey every suite and ran nothing. Is that shift accepted under the short form?
- If accepted: the form stands, with the shift named in its Out-of-scope line.
- If that mechanism needs a test of its own: that is a separate node, and this form's text is unchanged.
- If the shift is read as touching a property under test (§21a; "in doubt, full"): the piece takes the full form, and the text above is not used.

## Files read (all in D:/wt/read-1203c)
- `engine/README.md` (Owner's index)
- `kernel/README.md` (Owner's index)
- `state/consults/2026-12-03-engine-cancel-test-interrupt-reaches-prepare-diagnosis-reviewer.md` (whole)
- `engine/src/cancel.rs` (whole)
- `engine/src/dataset.rs` (tests module head, two `cancel_when_executing` tests)
- `engine/src/index.rs` (`a_cancel_inside_the_index_scans_execute_window_ends_the_build_cancelled`)
- `governance/PLAN.yaml` (node engine-cancel-test-interrupt-reaches-prepare)
- `state/directives/2026-12-03-advisor-ruling-adv-2026-12-03-05-the-cancel-tests-diagnosis-starts-the-webview-form-drafted-only-c1s-timing-case-asked.md`
- `state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-05-room-on-c-the-red-in-as-engine-suite-is-a-finding-the-warm-up-stands.md`
- `state/directives/2026-11-16-advisor-ruling-adv-2026-11-16-06-the-humans-directive-of-2026-11-16-put-in-force-focus-record-classes-runs-pieces-models-the-two-drafts-the-held-dispatches-go.md`
- `state/directives/2026-11-18-advisor-ruling-adv-2026-11-18-02-the-cap-stays-the-strongest-model-for-four-grounds-named-in-each-brief-four-kinds-of-message-the-rest-daily-the-alarm-read.md`
- `governance/AUTONOMY.md` (§21 to §21d; §25 (e))
- `governance/forms/engine/LOD-TIER-IDENTITY-BINDS-FILE-NAME-PREREGISTRATION.md`
- `.claude/agents/architect.md`
- Grep only:
  - `docs/PREREGISTRATION-TEMPLATE.md`
  - `governance/forms/engine/ENGINE-CANCEL-BEFORE-EXECUTE-SIBLINGS-PREREGISTRATION.md`
  - `governance/forms/engine/STREAM-CANCEL-RETURNS-LEFT-UNMARKED-PREREGISTRATION.md`
  - a repository grep, outside `state/`, for the test's name
  - glob listings of `state/directives` and `governance/forms/engine`

Report path: `state/drafts/2026-12-03-engine-cancel-test-interrupt-reaches-prepare-short-form-lead-data-draft.md` (not written by me; this message is the report). sha256: not computed, since I wrote no file and ran nothing; the custodian computes it at filing.
