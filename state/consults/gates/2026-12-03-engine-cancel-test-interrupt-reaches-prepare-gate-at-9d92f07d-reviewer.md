# engine-cancel-test-interrupt-reaches-prepare: the gate at 9d92f07d, the reviewer (PASS WITH NOTES)

*The single gate under the five-line form (`governance/forms/engine/ENGINE-CANCEL-TEST-INTERRUPT-REACHES-PREPARE-PREREGISTRATION.md`), the reviewer alone. Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. The reviewer was dispatched as logged at 2026-12-03T15:11:37Z, and its message was received before 2026-12-03T15:27:35Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T15:11:27.957Z to 2026-12-03T15:26:06.954Z, 109 on claude-opus-5-5; its calls: Bash 136, Read 4, SubagentHandback 1; 68 of its calls had the main checkout as their working folder, none naming it by path (the facts give counts only). Nothing is changed or masked. Below the rule, 20091 bytes, sha256 02f80f3a2cc17e6f6d3d1181a4d47704afa5ca42bf9042eb04826076093dc614. Its words are the reviewer's. Its proposed doc-comment words are the reviewer's, not the human's; its last open point, on the commit's sign-off trailer, is the custodian's to answer: the trailer is the one `git commit -s` adds from the configured identity, as on every commit of this repository, and not a typed line.*

---

PASS WITH NOTES AT 9d92f07d (reviewer); POSTURE (a) changes nothing (b) changes nothing (c) changes nothing — cut/engine-cancel-test-interrupt-reaches-prepare @ 9d92f07d5f0198065413a5ba9b82f9bb54f617f1

Main commit read for the records: 86752a4ca8f0bd1add6639bc78305f3e5af18209 (every record read through `git -C D:/wt/cancelfix cat-file -p 86752a4c…:<path>`).

Start state: `git -C D:/wt/cancelfix rev-parse HEAD` printed 9d92f07d5f0198065413a5ba9b82f9bb54f617f1. `status --porcelain` printed nothing. The branch is cut/engine-cancel-test-interrupt-reaches-prepare. At the end HEAD was the same, the porcelain was empty, and cancel.rs's sha256 was 988b2435…bd4995.

## 1. The commit
- `git log --format='%H %P %s' 0aa4f9c0…..9d92f07d` printed one line: `9d92f07d… 0aa4f9c01238… test: engine/src/cancel.rs: the in-flight cancel test cancels once the guarded closure that runs its query has begun`.
- `git show --stat` printed `engine/src/cancel.rs | 37 +++++++++++++++++++++++++++++++------`, 1 file changed, 31 insertions(+), 6 deletions(-).
- So it is one commit whose parent is the base, and it touches engine/src/cancel.rs alone. The file is 40775 bytes, sha256 988b24355e9171cec25ceb0ba5aa3aed287f39ee7b38443341980ca650bd4995 (stat -c %s, sha256sum). Both match the locators.

## 2. The scope
- `git diff --numstat 0aa4f9c0…...9d92f07d` printed `31	6	engine/src/cancel.rs`. By §21c that is 37, within the Scope line's 80.
- `git diff -U0` hunks: @@ -493,0 +494,18 @@, -501,0 +520,3, -502,0 +524, -506 +528, -512,4 +534,4, -519 +541,4.
- At the head, every changed line is either the new doc comment (494–511) or inside `an_in_flight_query_is_interrupted_not_merely_flagged` (513–549). Both lie inside `#[cfg(test)] mod tests` (444–926).
- A node byte comparison (base blob e777de98…489b84, 39106 bytes, against the head) found everything before the new doc comment identical (`prefix identical: true`) and everything from the next test onward identical (`suffix identical: true`).
- The block-on-sight list, item by item:
  - Other files: none. Each of dataset.rs, index.rs, README, KNOWN-LIMITATIONS, kernel/, protocol/, Cargo.toml, lockfile and workflows is absent (`diff --name-only` lists only cancel.rs).
  - Lines outside the test and its doc: none. The header, cancel_inner, execute_guarded, is_executing and its doc, attach, detach, REINTERRUPT_INTERVAL, test_support, the helpers and the other tests are all in the identical prefix or suffix.
  - Sleep: removed, not added. Token counts in the test, base→head: `sleep` 1→0, `from_millis` 1→0, `retry` 0→0, `#[ignore` 0→0, `loop` 0→0.
  - Raised bound: none (`from_secs` 1→1).
  - Query text and the 10 s bound: each occurs once in the base test and once in the head test.
  - New helper, pub item, dependency or feature: none (`fn ` 1→1, `pub ` 0→0; no Cargo file in the diff). signal, await_signal and Guarded are used unchanged.

## 3. The order, by reading (ADV-2026-12-03-07 item 1). Lines are at the head.
- **Prepare before the canceller: yes.** `conn.prepare(...).unwrap()` is at 520–522, on the test thread. The canceller is spawned at 525–531.
- **Order of the cancel: yes.** The canceller's `t.cancel()` (529) runs only after `await_signal` (528) returns Ok. await_signal (726–729) panics on any Err, so on that path no cancel is reached. Receipt needs the send in the closure `query_begun()` (535; the sender is in signal, 732–740). The closure runs only at `f()` (318). That call comes after the `in_execute` store (312) and after step 2's check and return (315–317).
- **Can a cancel reach prepare or step 2? No.** 529 is the test's only cancel. attach (519) raises nothing on an uncancelled token (381–383). No BatchStream or cancel_for_drop is in the test.
- **in_execute at the cancel: true while the closure runs.** It is cleared only by WindowOpen's drop at 320, after `f` returns. So cancel_inner reads it true at 230 and spawns the re-interrupter (237–253), unless the canceller is starved until the whole scan has returned. That is the Out-of-scope line's named residual, and it fails the first assertion (Ok or Cancelled) or the elapsed bound, never passes. A cancel that lands after the send and before query_arrow begins is the window the re-interrupter covers (DuckDB's clear at execution's start, diagnosis item 2).
- **First assertion: yes.** `matches!(outcome, Guarded::Err(_))` (541–544) fails for both Guarded::Cancelled and Guarded::Ok.
- **Canceller's wait: yes.** The only wait is `recv_timeout(TEST_LIVENESS_DEADLINE)` (727), 60 s (451). One more exit exists: if the closure is dropped without running, its sender drops and recv returns Disconnected at once. It panics with the same message, and M1 below showed exactly this, in 0.08 s. A failure therefore ends by name either way.

## 4. What stays unchanged (node byte comparison against the base, r-02)
- Query text: 1/1.
- `Duration::from_secs(10)`: 1/1.
- Both assertion message literals: 1/1 each.
- `t.attach(conn.interrupt_handle()).unwrap();`: 1/1.
- No sleep, retry or repeat, ignore or raised bound. No new fn or pub item.
- Every region outside the test and its doc comment is byte-identical, per check 2's prefix and suffix comparison.
- No dependency or feature: the diff names no Cargo file.

## 5. The runs (each in its own shared hold, logs in D:/wt-data/cancelfix/gate-rev)
- **Disk** before every hold: C: 43277–43284 MB and D: 51042–51080 MB, both above the floors.
- **r-01, at the head:** `timeout -s KILL 1200 cargo test --locked -p spatial-engine --lib cancel::`, exit 0. It printed `test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 205 filtered out; finished in 0.07s`.
- **r-04, at the head:** `timeout -s KILL 300 cargo test --locked -p spatial-engine --lib`, exit 0. It printed `test result: ok. 221 passed; 0 failed; …; finished in 4.21s`, and the changed test showed `... ok`. This is the Tests+mutation line's green.
- **Mutation scripts:** for every mutation I used the worker's script, after reading it whole. Sizes and sha256 match the report: w-04 608 B 109bdbcf…; w-05 612 B 049a8d63…; w-06 1098 B 42d3d5d9…; w-07 831 B 36904710…. Each script stops unless its anchor occurs exactly once. Before each mutation the sha256 was 988b2435…, and I made a cp copy (r-05, r-07, r-09, r-27). After each run I restored by cp; the sha256 was 988b2435… again and the porcelain was empty.
- **M1** (r-06, bound 1200 s): exit 101, red at the join. Lines from the log:
  - `panicked at engine\src\cancel.rs:729:33:` / `timed out waiting for: the guarded closure to begin the query` (await_signal, on the canceller thread)
  - `panicked at engine\src\cancel.rs:540:26:` / ``called `Result::unwrap()` on an `Err` value: Any { .. }`` (the join, which is head 539 plus the one inserted line)
  - `15 passed; 1 failed … finished in 0.08s`. So the panic came from the dropped sender, not from the deadline.
- **M2** (r-08, bound 1200 s): exit 101, red at the Guarded::Err assertion. Lines from the log: `panicked at engine\src\cancel.rs:542:9:` / `an interrupt must fail the running query`, and `finished in 22.17s`. There was no await_signal panic.
- **M3** (the re-interrupter's spawn deleted; 1466 bytes removed):
  - **r-10:** `--no-run`, bound 1200 s, exit 0. Its only warning: `constant REINTERRUPT_INTERVAL is never used`.
  - **r-11:** `cancel:: -- --list`, bound 300 s. It listed 16 tests (r-12).
  - **Single tests:** each test then ran alone with `--exact`, bound 300 s, one hold each (r-13 to r-26):
    - **Passed, 0.00–0.03 s:** a_cancel_after_execution_returns…, a_cancel_entering_before_a_drop…, a_drop_entering_before_a_cancel…, a_repeated_cancellation…, a_stamp_that_panics…, a_token_refuses…, **an_in_flight_query_is_interrupted_not_merely_flagged (green, as the form allows)**, an_interrupt_on_an_idle_connection…, an_interrupt_raised_after_prepare…, an_observer_that_sees_the_flag…, cancel_for_drop_stamps_nothing…, cancellation_is_visible_and_sticky.
    - **Failed by its own deadline: a_cancel_landing_before_execution_begins_is_re_raised_once_it_has** (r-15, run with --nocapture), exit 101. Lines from the log: `ended in 60.0011013s`, then `panicked at engine\src\cancel.rs:596:9:` / `the re-interrupter must end the query before the liveness watchdog does`. That is the `fired` assertion at head 619–622, shifted by the deletion. Red, as required.
    - **Ran to the bound: the_re_interrupter_exits_when_the_execute_window_closes** (r-26). It was killed at the 300 s bound, exit 137, at about 15:22:50Z (log last written 15:18:50Z; notice at 15:22:54Z). The last log line: `test cancel::tests::the_re_interrupter_exits_when_the_execute_window_closes has been running for over 60 seconds`. Afterwards, `Get-Process | Where-Object { $_.Path -like "D:\wt-targets\cancelfix\*" }` printed nothing, so there was no process to stop.
    - **the_request_is_stamped_before_the_flag_is_published** and **two_concurrent_cancels_stamp_once…** were not run alone under M3. My r-12 list holds them, but I ran 14 singles, not 16. This is a gap in my M3 coverage. Both are seam tests with no DuckDB query, both were green under M4 and at the head, and the worker's module run under M3 (w-15) shows two_concurrent_cancels… `ok`.
    - Tests 5 to 7 were issued as three tool calls in one batch, each in its own hold. Their logs were written at 16:16:55, 16:16:57 and 16:17:00 local time, so they ran one after another.
- **M4** (r-28, cancel_inner's first interrupt deleted; bound 1200 s): exit 0. `test result: ok. 16 passed; 0 failed; … finished in 0.07s`. Every test, the changed test among them, stayed green. As the form says, this is recorded as the gap and proves nothing.
- **fmt:** `cargo fmt -p spatial-engine -- --check` exited 0 at the head (r-03) and again after the last restore (r-29).
- **The build folder:** D:/wt-targets/cancelfix now holds the lib-test binary built under M4. The restored source is newer, so the next build rebuilds it.

## 6. CI
`gh run list --branch cut/engine-cancel-test-interrupt-reaches-prepare` showed five push runs at 2026-12-03T14:06:40–41Z, all completed with success, none in progress:
- Ported notices (47122956559)
- Rust fmt (…463)
- Governance CI (…508)
- Product CI — shell (…374)
- Product CI — Rust workspace (…472)

## 7. The doc comment against the form
It does not meet the Tests+mutation line. The committed comment (499–501) says the observed results are in the report, not in the comment, and it gives expected results. So:
- for M2 it does not say which ending was observed;
- for M3 it does not say that the changed test was observed green.

The expectations it states do match every run (mine and the worker's), so no clause is false. This is a Documentation finding, must-fix before the merge.

The wording is the worker's, not the human's. Under §31 the worker applies the words below with no re-gate, and the PR body lists them. The correction is words only: it is inside a `///` comment and changes no code. After it, §21c counts 34 insertions + 6 deletions = 40, within 80. Every New line is 100 columns or fewer.

Old (13 lines, byte-copied from my file r-31-old-doc.txt, which I cut from the head file; sha256 a02d3c2fe0057241f4b9eea19db9d01ac1fb14968f110c42ddae994e3625ed80, occurs once in the file):
```
    /// Mutations this test is held against, each applied once, run and reverted; what each was
    /// observed to do is in the piece's report, not here, and what follows is what each is expected
    /// to do:
    /// - M1: `t.cancel()` just before `execute_guarded`. The guard returns `Cancelled` without
    ///   running the closure, no signal is sent, and the test fails at the join.
    /// - M2: the closure signals only after `query_arrow` returns. The query runs to completion
    ///   before the cancel, and the test fails at its `Guarded::Err` assertion, or at the join if
    ///   the scan outlasts `TEST_LIVENESS_DEADLINE`.
    /// - M3: the re-interrupter's spawn in `cancel_inner` deleted. This test turns red only when
    ///   its one interrupt lands before DuckDB's clear at execution's start, which no run can force;
    ///   `a_cancel_landing_before_execution_begins_is_re_raised_once_it_has` is the test that fails.
    /// - M4: `cancel_inner`'s first interrupt deleted. The re-interrupter ends the query without
    ///   it, so this test is expected to stay green: the gap, pinned by no test here.
```
New (16 lines; D:/wt-data/cancelfix/gate-rev/r-35-new-doc.txt, 1392 bytes, sha256 2b1e84773e6e042c11b28bde6323149dae2c799032fe88b961f0df243cdc2158, occurs 0 times in the file now):
```
    /// Mutations this test is held against, each applied once, run and reverted, as observed:
    /// - M1: `t.cancel()` just before `execute_guarded`. Red at the join: the guard returned
    ///   `Cancelled` without running the closure, the unrun closure was dropped with its sender,
    ///   and `await_signal` panicked at once, well inside `TEST_LIVENESS_DEADLINE`.
    /// - M2: the closure signals only after `query_arrow` returns. Red at its `Guarded::Err`
    ///   assertion: the query ran to completion before the cancel, inside `TEST_LIVENESS_DEADLINE`,
    ///   so the canceller's wait did not time out.
    /// - M3: the re-interrupter's spawn in `cancel_inner` deleted. This test stayed green; it turns
    ///   red only when its one interrupt lands before DuckDB's clear at execution's start, which no
    ///   run can force. `a_cancel_landing_before_execution_begins_is_re_raised_once_it_has` turned
    ///   red at its `fired` assertion once its watchdog ended the query;
    ///   `the_re_interrupter_exits_when_the_execute_window_closes` has no watchdog and ran on to
    ///   the run's bound, so M3 is run one test at a time.
    /// - M4: `cancel_inner`'s first interrupt deleted. This test and the module's other tests
    ///   stayed green: the re-interrupter ends the query without it. That is the gap, pinned by no
    ///   test here, and it proves nothing.
```
Clause check (lines at the head):
- **M1:**
  - "red at the join": r-06 and w-11 both show cancel.rs:540:26, the join.
  - "returned Cancelled without running the closure": 315–316. The closure's first act is the send, and no send was received.
  - "dropped with its sender": the closure owns the sender (732–740) and is dropped unrun when execute_guarded returns.
  - "panicked at once, well inside the deadline": 0.08 s in both runs, against 60 s (451).
- **M2:**
  - "red at its Guarded::Err assertion": 542:9 with its message, in r-08 and w-13.
  - "ran to completion before the cancel": that is what the mutation does.
  - "inside the deadline, no timeout": 22.17 s and 21.78 s, and no await_signal panic.
- **M3:**
  - "this test stayed green": r-20 and w-15.
  - "red only when … which no run can force": the form's reading (Tests+mutation) and the diagnosis, item 2.
  - "turned red at its fired assertion once its watchdog ended the query": r-15 and w-16 show `ended in 60.00…s` and 596:9 with the fired message.
  - "has no watchdog and ran on to the run's bound": 625–663 have no watchdog, and the query is range to i64::MAX (636). r-26 was killed at 300 s; w-15 ran on for about two hours until the custodian stopped it.
- **M4:**
  - "this test and the others stayed green": r-28 and w-18, 16 passed.
  - "the re-interrupter ends the query without it": 230–253 still run when in_execute is true.
  - "pinned by no test here": the whole module was green under M4.

Ordinary use is not involved (this is a test comment), and no case is left that needs a dev-only switch.

## 8. The worker's report
These claims hold where I checked them:
- The base hash and size: e777de98…, 39106 B (r-02).
- The diff and the numstat.
- The 16/205 module result and the lib's 221 passed: matched by r-01 and r-04. w-03 holds 56 `test result: ok` lines and none failed.
- Script sizes and hashes.
- M1 at the join (line 540, with await_signal's text).
- M2 at 542:9, 21.78 s, no timeout.
- M3: the changed test ok, 1466 bytes removed, the dead_code warning only.
- Departure 2: the sibling alone fell at 596:9 after `ended in 60.0008904s`. My r-15 reproduces it.
- M4: 16 passed.
- fmt passed.
- verify-cites: w-09 and w-19 both end in `verify:cites PASS — …4378 file(s)…`.
- The commit was made with `-s`: the message carries a Signed-off-by trailer.
- w-15's tail reads EXIT=127, after exit code 0xffffffff. The header attributes that exit to the custodian's stop.

Not checkable by me:
- departure 3 (the refused read of a background task's output; the brief forbids me any transcript or task output);
- the df table;
- the claim that the brief ordered the commit before the mutations' record (departure 1's premise);
- the full crate run's other binaries' timings beyond the log's lines.

One precision: under M1, the worker calls the canceller's panic text a timeout. By the run's 0.08 s it is the sender's disconnect, which await_signal reports with the same message.

## 9. The posture (ADV-2026-11-29-06 item 2)
(a) changes nothing. I checked the whole diff (one file; every hunk inside `#[cfg(test)] mod tests`, cancel.rs:444–926, which is absent from the shipped build) against docs/09 read whole: grants, the threats it designs for, listening sockets, predicate admission, telemetry. The diff touches no grant, credential, log, redaction, network, export or telemetry path. Refuted by any changed line outside cfg(test), or any changed line that reaches logging, grants, credentials, network or traces.

(b) changes nothing. `git diff --name-only` lists only engine/src/cancel.rs. No protocol/ or kernel/ path, and no data-plane admission code (token, Origin, port binding) is in the diff (ADR-019, ADR-020). Refuted by a protocol/, kernel or data-plane admission path in the diff.

(c) changes nothing. No frontends/ path, Tauri command or `capabilities/` file is in the diff (same name-only listing). Refuted by any frontends/shell/src-tauri or capabilities file in the diff.

## 10. The Out-of-scope line
- `git diff --name-only 0aa4f9c0…...9d92f07d | grep -v '^engine/src/cancel.rs$' | wc -l` printed 0.
- `git diff --name-only … -- protocol/ Cargo.toml '**/Cargo.toml' Cargo.lock '**/Cargo.lock' .github/ frontends/ kernel/ docs/ | wc -l` printed 0.
- So nothing outside engine/src/cancel.rs is touched: no protocol/ path, Cargo.toml, lockfile or workflow.

## Findings
- **Correctness:** none. The order holds by reading (check 3). Every product attach site is followed by execute_guarded (grep: dataset.rs 1692/1693, 2063/2065, 2236 with stream.rs 1839; index.rs 335/338; layout.rs 349/351, 452/454; rowgroup.rs 345/347), so the doc comment's "the guarded path every product caller takes" holds.
- **Evidence:** none blocking.
  - M1 and M2 turned red at their named points.
  - Under M3 the named sibling turned red at `fired`, and the changed test stayed green as the form allows.
  - M4 stayed green, which the form records as the gap.
  - The head lib run is green, and CI is green.
  - My M3 singles omitted two seam tests (see check 5); this does not touch any claim the form makes.
- **Documentation (must fix before the merge):** the doc comment does not record the mutations as observed, as the Tests+mutation line asks. The exact Old and New are in check 7. It is words only, changes no code, and is the worker's wording: applied with no re-gate, and listed in the PR body.

Open, not ruled:
- **The first assertion's predicate:** any Guarded::Err passes it, not only DuckDB's INTERRUPT. So an unrelated query error inside 10 s would pass the test. This is the same as the base's `is_err()` and is outside this form.
- **The commit's sign-off trailer:** it carries an email address, added by `git commit -s` from config. Whether that conflicts with the custodian's brief rule on email in commit messages is for the custodian.

REPORT PATH: state/consults/gates/2026-12-03-engine-cancel-test-interrupt-reaches-prepare-gate-at-9d92f07d-reviewer.md
