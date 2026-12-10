# engine-cancel-first-interrupt-pinned-by-a-test: the gate at dc8e0178, the reviewer (PASS WITH NOTES)

*The reviewer's gate on the piece's branch at dc8e0178ac541445806dec312efd52376527d87f, its only gate under its five-line form (`governance/forms/engine/ENGINE-CANCEL-FIRST-INTERRUPT-PINNED-BY-A-TEST-PREREGISTRATION.md`; ADV-2026-11-16-06 item 2 (b)), with the records read at main b4763aef. Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. The reviewer was dispatched as logged at 2026-12-03T18:53:23Z, and its message was received before 2026-12-03T19:06:43Z (date -u, the hold note). By the facts script, its records run from 2026-12-03T18:53:17.181Z to 2026-12-03T19:06:19.668Z, 136 on claude-opus-5-5; its calls: Bash 156, Read 20, Grep 2, SubagentHandback 1. 78 of its Bash calls had the main checkout as their working folder, the folder its shell starts in; the facts give no command text, and the report says its git commands named D:/wt/firstint. Its logs r-01 to r-43 are in D:/wt-data/firstint/gate-rev, as it says. Its D-1 words are on the branch as b68177e69b529ef4671b5bfb5aad876ab92f7c87 (engine/README.md, one line; the New byte for byte), committed by the custodian after this gate, as logged at 2026-12-03T19:09:30Z; words only, so no re-gate, as the finding says. Nothing is changed or masked. Below the rule, 17410 bytes, sha256 1e901c3b595a3bd59106cbecdd9216cec228cd58535d30fbdf91365d879e0042. Its words are the reviewer's.*

---

PASS WITH NOTES AT dc8e0178 (reviewer); POSTURE (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/engine-cancel-first-interrupt-pinned-by-a-test @ dc8e0178ac541445806dec312efd52376527d87f. Base bc6b064edb16c8ee5b25cc5549275018c55c1293. Records read at main b4763aef6fffa4dfb85e1f8595aa00ff93057348.

Pre-check: `git rev-parse HEAD` printed dc8e0178ac54…; `git status --porcelain` printed nothing. All logs and scratch files are in D:/wt-data/firstint/gate-rev (r-01 to r-43).

**1. The commits.** `git log --format='%H %P %s' bc6b064e..dc8e0178` lists three commits: bff2da4b (parent 47adb348), 500e62da (parent bff2da4b), and dc8e0178 (parents 500e62da and bc6b064e, "chore: merge main (PR 379's merge bc6b064e) …"). The merge brings nothing of its own:
- the `--stat` of 500e62da..dc8e0178 and of 47adb348..bc6b064e are byte-identical (`cmp` printed STAT-IDENTICAL; both end "44 files changed, 5024 insertions(+), 134 deletions(-)");
- the two full diffs have the same sha256, d35e5b54…0ac5;
- merge-base(bc6b064e, 500e62da) is 47adb348.

**2. The scope.** `git diff --numstat bc6b064e dc8e0178` printed `2 2 engine/README.md` and `108 9 engine/src/cancel.rs`. Those two files alone.
- **Product lines unchanged.** `head -443` of the base file and of the head file both hash to bdfdcf79…019d. `mod tests` opens at line 445.
- **Where the cancel.rs changes sit.** `git diff -U0` gives seven hunk headers, all at base line 503 or later:
  - the in-flight test's doc comment;
  - its predicate line (545 → 549);
  - the new test, inserted after the in-flight test (+558,70);
  - the exit test's doc comment (+702,3);
  - the watchdog and assertion inside the exit test (+719,16 and +741,6).
  - Every changed line is inside `#[cfg(test)] mod tests`, in the three tests and their doc comments.
- **README.** Two lines change: the Last-verified line and the Cancellation row.
- **§21c count:** 2+2+108+9 = 121, within 125.
- **Block-on-sight list, item by item:**
  - Any other file, engine/src/stream.rs, dataset.rs, index.rs, KNOWN-LIMITATIONS.md, kernel/, protocol/, a Cargo.toml, a lockfile or a CI workflow: held. A path grep over `--name-only` matched nothing (rc=1).
  - Any line outside `mod tests`: held (the hash above).
  - Any other test or helper (until_live, held, await_signal, signal, TEST_LIVENESS_DEADLINE, T2 and its sleep watchdog): held. No hunk falls in the base ranges of T2 (577–627), the helpers (453–464, 717–743) or the constant (451).
  - T2's and T3's `Guarded::Err(_)` assertions: held, unchanged at head lines 693 and 747.
  - In the in-flight test, the query text, the 10 s bound, both messages and the canceller's order: held. Only the predicate line (`-545 +549`) and the doc comment change.
  - A call of is_executing or test_support: held. A grep of the diff's +/- lines found none.
  - A sleep, retry, repeat, ignore attribute, raised bound or new constant: held. The only "sleep" match is the doc words "no sleep".
  - An assertion on a duration or a fetch count: held. The new test prints its fetch count and asserts nothing on it or on any time.
  - A new helper, pub item, dependency or feature: held.
  - Any README line outside the two index lines: held.

**3. The tests, read at the head.**
- **The new test** (cancel.rs:576–626):
  - It has no clock, no sleep and no thread of its own; it calls only conn, prepare, execute_guarded and arrow.next.
  - At t.cancel() (596), in_execute is false: `WindowOpen` is dropped at line 320 before execute_guarded returns. So cancel_inner's `first && in_execute` (230) is false, and no re-interrupter is spawned. `attach` (581) raised nothing, because the token was not yet cancelled (381).
  - The strong-count assertion (595–601) shows this with a margin, not with certainty. A spawned thread holds its Arc clone through at least one REINTERRUPT_INTERVAL sleep (240) before it can see in_execute false and exit. A spawn is therefore caught unless the test thread stalls for about 10 ms or more between 231 and 598. That stall would give a false pass, never a false red.
  - I probed this with an extra mutation, X1, which the form does not order: `if first && self.inner.in_execute.load(Ordering::SeqCst) {` replaced by `if first {`. I ran the new test alone (r-43). It went red at cancel.rs:597, verbatim "assertion `left == right` failed: a cancel outside the window must spawn no re-interrupter", with left 2 and right 1. The file was restored to sha256 615ed20d…6887.
  - The drain is bounded at 1024 (603). Each payload is read as &str, then as String (608–612), and must contain "Interrupted" (614). The test fails by name if the stream ends (606) or the bound is reached (625). It prints the fetch number (617–620) and asserts nothing on it.
- **The in-flight test.** Only its doc comment and the first assertion's predicate change. The predicate is now `matches!(&outcome, Guarded::Err(e) if e.to_string().contains("INTERRUPT"))` (549), and its message is unchanged.
- **The exit test** (706–765):
  - The watchdog takes `done_rx.recv_timeout(TEST_LIVENESS_DEADLINE)` with no sleep (727).
  - It sets fired and interrupts only on `RecvTimeoutError::Timeout` (728–731). It exits on a send or a disconnect.
  - Then done_tx is dropped (741), the thread is joined (742), and `!fired` is asserted with the form's message (743–746), all before the existing assertions.
- **ADV-2026-12-03-20 item 9: the "does not pin" sentence** (565–570). It is byte-equal to lead-data's draft (read, section 3), joined across its comment lines. Clause by clause:
  - (i) "a cancel that lands while a fetch is already in flight is reached by the same flag, through DuckDB's per-chunk check": holds, by reading. The first interrupt sets ClientContext's one interrupted atomic (diagnosis item 2). The pipeline executor checks it per chunk (diagnosis item 2, Execution). No clear exists on the fetch path: the diagnosis lists the clears only in Prepare, PendingQueryPreparedInternal and the auto-commit begin. That fetch drives the streaming execution is lead-data's read, section 1 W4, from the crate's source, not the diagnosis's. My runs agree: in every run the first fetch after a between-fetch cancel failed with the interrupt.
  - (ii) "a cancel inside the execute window without the first interrupt is still ended by the re-interrupter, from its first turn, a latency difference only": holds, by the code. On the token's first cancel with in_execute true, the thread is spawned (230). It sleeps 10 ms, then re-raises on every turn while in_execute is true and a handle is bound (240–252). The outcome is the same either way: Guarded::Err from the interrupted query, or Cancelled through step 4. Observed: under M4, the in-flight test, T2 and T3 stayed green (r-16).
  - (iii) "an OS that refuses the re-interrupter's thread leaves the first interrupt alone inside the window, which no test can force without a hook in the product": holds. `Builder::spawn`'s Err is discarded (237), and no test-build seam reaches the spawn. That no test can force it is a reading; exhausting threads by load is not deterministic.

**4. What stays unchanged** (against bc6b064e):
- The product lines' hashes are equal (check 2).
- The hunk ranges miss until_live, held, await_signal, signal, TEST_LIVENESS_DEADLINE and T2 (sleep watchdog at 673–677 intact).
- `Guarded::Err(_)` remains at 693 (T2) and 747 (T3).
- In the in-flight test, the query text (528), the 10 s bound (553), both messages (550, 554) and the canceller's order (531–538) match the base.
- No is_executing, test_support, sleep, ignore, constant or pub item appears in the diff's changed lines (grep). No assertion on a duration or a fetch count was added. No dependency or feature changes: no Cargo path is in the diff.

**5. The runs.** Each ran in its own shared hold with `timeout -s KILL`. df before each run showed C: at about 42920 MB and D: at about 57644 MB or more. Every Get-Process listing after a run was empty; no run reached its bound.
- **Head, `cancel::` module** (1200 s; r-11): "test result: ok. 17 passed; 0 failed; … finished in 0.09s". The new test printed verbatim "a_cancel_outside_the_execute_window_is_reached_by_the_first_interrupt_alone: fetch 1 failed with the interrupt".
- **Head, lib** (300 s; r-13): "test result: ok. 222 passed; 0 failed; …".
- **fmt:** `cargo fmt -p spatial-engine -- --check` gave rc=0 and empty output (r-14).
- **How I mutated:** each mutation was one anchored node replace that exits unless the anchor occurs exactly once. I did not use the worker's scripts. Before each, the file's sha256 was 615ed20d…6887 and a copy went to r-15, r-17, r-19, r-21 or r-42. After each, the copy was restored, the sha256 matched and the porcelain was empty.
- **M4** (`h.interrupt();` → `let _ = h;` in cancel_inner; r-16): "16 passed; 1 failed … finished in 0.10s". The new test failed at cancel.rs:625 with verbatim "no fetch of 1024 failed after the cancel: the first interrupt reached nothing". That is the drain bound, so every fetch returned Some. Falls as named.
- **M5** (`stmt.query_arrow([])` → `Err::<(), duckdb::Error>(duckdb::Error::QueryReturnedNoRows)` after `query_begun();`; r-18): "16 passed; 1 failed … 0.08s". The in-flight test failed at 548:9, "an interrupt must fail the running query": the first assertion. Falls as named.
- **M2** (`let r = stmt.query_arrow([]); query_begun(); r`; r-20): "16 passed; 1 failed … finished in 19.29s". The in-flight test failed at 549:9, the first assertion. Falls as named. The worker's run took 55.83 s; neither figure is asserted.
- **M3** (the 17-line `Builder::new()…spawn(…)` block deleted):
  - `--no-run` built (r-22), with the expected warnings for the unused `inner` and REINTERRUPT_INTERVAL.
  - `-- --list` (r-23/r-24) named 17 tests.
  - Each test then ran alone with `--exact`, one hold each, 300 s (r-25 to r-41):
    - **the_re_interrupter_exits_when_the_execute_window_closes:** red by its own deadline, at 726:9 (head 743, the `!fired` assertion), "finished in 60.02s".
    - **a_cancel_landing_before_execution_begins_is_re_raised_once_it_has:** red at 679:9 (head 696, its fired assertion), "ended in 60.0011674s", "finished in 60.02s".
    - **The new test:** green, "fetch 1 failed with the interrupt".
    - **The in-flight test:** green.
    - **The other 13:** each green in at most 0.03 s.
  - No test ran on to the bound.
  - Disclosure: the runs of the first two tests (a_cancel_after_execution_returns…, a_cancel_entering_before_a_drop…) were issued in one tool batch. Each was its own process in its own hold. Their logs' mtimes are 3 s apart (20:00:19 and 20:00:22). Neither test runs a query.

**6. CI.** `gh run list --branch cut/engine-cancel-first-interrupt-pinned-by-a-test`:
- At 500e62da, Governance, Shell and Rust workspace were cancelled; Rust fmt and Ported notices succeeded.
- At dc8e0178, Ported notices, Rust fmt, Governance and Shell succeeded. "Product CI — Rust workspace" (47172934113) ended in failure: windows-latest and ubuntu-24.04 succeeded, and the macos-latest job was cancelled with no step run. Its check-run annotation, verbatim: "The job was not acquired by Runner of type hosted even after multiple attempts".
- Nothing is in progress.

**7. The doc comments against the form.**
- **The new test's comment** (558–575) says what it pins and what it does not pin. It records M4 as red at the drain bound with all 1024 fetches Some and the other 16 green, which r-16 confirms. It records M3 as green, which r-28 confirms. Meets Change (4).
- **The in-flight test's comment:**
  - M3 rewritten: the exit test ends by its watchdog, is red at fired, and the module run gave 15 green, 2 red, 60.11 s. This agrees with the worker's w-24 and with my per-test reds. Meets.
  - M4 rewritten: the first interrupt is pinned by the new test, red under M4, the rest green. Agrees with r-16. Meets.
  - M5 added: agrees with r-18. Meets.
  - M2 re-taken: red at the first assertion after the full scan, "(one module run, 55.83 s)". Agrees in kind with r-20, though mine took 19.29 s.
- **"Its duration printed and recorded, never asserted":** the in-flight test prints no duration, and the form's Scope forbids adding a print to it (only the predicate and the doc comment may change). So the line cannot be met literally within the Scope. The comment records cargo's own printed module time and labels it as a module run. It does not present it as the test's own duration, and nothing asserts it. As far as the Scope allows, I read that as meeting the line. Whether a module time stands for "its duration" is open for the record; I rule nothing on it.
- **The exit test's comment** (702–704): watchdog, red at fired under M3, 60.11 s module run. Agrees with r-39 (60.02 s alone). Meets.
- No correction to any comment.

**8. The owner's index.** The Last-verified clause does not meet the Scope line's convention. The other clauses give the short hash of the piece's own commit: b33e496d, 36c12ff2 and b52522c3 are each a piece commit later reached on main by a merge commit. The new test exists unchanged in code at bff2da4b: `git diff bff2da4b 500e62da` changes `///` lines only. Finding D-1 below.

**9. The worker's report.**
- **Checked and holding:**
  - The script sizes and sha256s (539/665764cd…, 503/08e48709…, 942/a895760e…, 485/54058415…).
  - The pre-mutation copy w-16, equal to bff2da4b's cancel.rs (8199105c…).
  - The green lines in w-04 (222 passed, 5.00s), w-13 (17 passed, 0.24s) and w-29 (222 passed, 8.59s).
  - The mutation logs w-18, w-21, w-24 and w-27: as reported, with the lines and counts given.
  - The numstat (121 at head; 118 at commit 1, 2/2 + 105/9).
  - Commit 2 being comments only.
  - Departure 1 (no print in the in-flight test) and departure 2 (the clause text).
  - Departure 4 (`--show-output` is in the logs).
  - Departure 5: bff2da4b carries one Signed-off-by trailer.
  - "Sonnet 5.5": .claude/agents/worker-high.md has `model: sonnet`.
- **Not checkable without transcripts:** departure 3 (the parenthesised first hold), departure 6 (the waits), departure 7 (the no-op `git add -N`), and "no process left running" during the worker's runs. My listings after my own runs were empty.

**10. The posture** (ADV-2026-11-29-06 item 2).
- (a) changes nothing: the diff is test code inside `#[cfg(test)] mod tests` of engine/src/cancel.rs plus two pointer lines of engine/README.md's owner's index. Lines 1–443 are byte-identical. Nothing touches grants, network, logging, credentials, loopback sockets or predicate admission. Refuted by: any changed line outside the tests module or the two index lines, or a test that opens a network or file path beyond an in-memory DuckDB.
- (b) changes nothing: no path under protocol/ or kernel/, and no data-plane admission code is in `--name-only`. Refuted by: a diff path in the data plane or its token or Origin handling (ADR-019, ADR-020).
- (c) changes nothing: no frontends/, capabilities/ or Tauri command path is in the diff. Refuted by: a diff path under frontends/shell/src-tauri or capabilities/.

**11. Out of scope.** `git diff --name-only bc6b064e dc8e0178` prints only engine/README.md and engine/src/cancel.rs. The grep for protocol/, kernel/, Cargo.toml/lock, .github/ and KNOWN-LIMITATIONS printed nothing (rc=1).

FINDINGS

Correctness: none.

Evidence: none. All four mutations fell as the Tests+mutation line names them. The head is green on the lib tests (222) and the module (17). No run reached a bound.

Documentation (must-fix before the merge; no re-gate):
- **D-1, engine/README.md, the Last-verified line.** The clause names the test's commit by description, not by id. This is a worker's README line, not the human's wording, so the worker applies it with no re-gate and the PR body lists it. The correction changes no code.
  - Old (occurs once): `the Cancellation row's first-interrupt test, at the first commit of the branch cut/engine-cancel-first-interrupt-pinned-by-a-test`
  - New: `the Cancellation row's first-interrupt test, at bff2da4b`
  - Clause check: bff2da4b holds tests::a_cancel_outside_the_execute_window_is_reached_by_the_first_interrupt_alone. Its code is byte-identical to the head's (500e62da changed `///` lines only), and the branch's merge commit will make it reachable from main, like b33e496d.

OPEN (named, not ruled)
- The macOS job at dc8e0178 was cancelled with no step run ("not acquired by Runner"), the same pattern as PR 379's (ADV-2026-12-03-20 item 12, ADV-2026-12-03-21 item 1). It is for the merge check.
- M2's recorded figure is a module time, not the test's own printed duration (check 7). The two observations differ (55.83 s and 19.29 s); neither is asserted.
- The strong-count assertion shows "no re-interrupter" with a margin of one REINTERRUPT_INTERVAL, not with certainty (X1 went red). The certain part rests on reading line 230. The M4 red does not depend on it.
- ADV-2026-12-03-20 item 8's end of the one-test-at-a-time rule needs the worker's M3 module run (w-24, 60.11 s, inside 1200 s) plus the merge. My M3 runs were one test at a time, as ordered.
- X1 was an extra mutation I made that the form does not order: one test alone, restored after.

REPORT PATH: state/consults/gates/2026-12-03-engine-cancel-first-interrupt-pinned-by-a-test-gate-at-dc8e0178-reviewer.md
