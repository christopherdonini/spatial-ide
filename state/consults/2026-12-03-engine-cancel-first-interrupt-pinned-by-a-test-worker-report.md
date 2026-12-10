*The worker's report on the node engine-cancel-first-interrupt-pinned-by-a-test, on its five-line form (`governance/forms/engine/ENGINE-CANCEL-FIRST-INTERRUPT-PINNED-BY-A-TEST-PREREGISTRATION.md`), by worker-high. Filed by the custodian from the worker's hand-back message, its text byte for byte with the harness's two-space indent removed (8656 bytes, sha256 07aca6d704763940e58d627eb1545574056222921febf398830eeaf2617b0abe); the worker wrote no file. Received before 2026-12-03T18:19:10Z (date -u, the hold note). After it the custodian took main in on the branch: the merge commit dc8e0178ac541445806dec312efd52376527d87f, with the parents 500e62da and bc6b064e (PR 379's merge), as logged at 2026-12-03T18:21:51Z. Its claims go to the reviewer's gate; nothing in it is a gate.*

---

PUSHED: 500e62dad10e222b9e8220231187a3a82dc059df

All four mutations fell as the form names them. Below are the departures I want you to see, then the evidence.

**Departures and stops (none is a stop)**
1. M2: the form says its duration is printed. The in-flight test prints no duration, and its first assertion fails before the elapsed assertion. I added nothing, since scope forbids it. The recorded figure is cargo's module "finished in 55.83 s". That is not the read's "about 22 s".
2. README Last-verified clause: no hash for the pointer exists before commit 1. The clause says "at the first commit of the branch cut/engine-cancel-first-interrupt-pinned-by-a-test". The advisor or custodian may want it in commit-hash form at the merge.
3. The first hold (build, w-04) had its command wrapped in parentheses, against "not inside braces or parentheses". The run was otherwise as ordered. All later holds used the plain shape.
4. The module runs added `-- --show-output` so the new test's fetch count prints. Without it the count is not visible.
5. Commit 1's `git -s` added a Signed-off-by line with git's own identity. I typed none and put no email in the report.
6. Waiting: I used bounded `tail -f | grep -m1` and `until` waits (each at most 115 s) on log files. No watcher or Monitor was started.
7. One no-op `git add -N engine/README.md` on a tracked file, before commit 1.

**Diff** `git -C D:/wt/firstint diff 47adb3488cce710948f0b7f0f9e6d35aef597687 HEAD` is the whole diff. I read it at HEAD, then sent it as one message. I did not add changes after that. The two files are engine/README.md and engine/src/cancel.rs.
engine/README.md changes two lines:
- The Last-verified line gains the clause "; the Cancellation row's first-interrupt test, at the first commit of the branch cut/engine-cancel-first-interrupt-pinned-by-a-test".
- The Cancellation row gains the pointer `engine/src/cancel.rs::tests::a_cancel_outside_the_execute_window_is_reached_by_the_first_interrupt_alone`.

engine/src/cancel.rs, tests module only:
- **In-flight test:** the first assertion is now `matches!(&outcome, Guarded::Err(e) if e.to_string().contains("INTERRUPT"))`, message unchanged. Its doc comment has M2, M3 and M4 rewritten and an M5 added, with the observed records below.
- **New test:** a_cancel_outside_the_execute_window_is_reached_by_the_first_interrupt_alone. It opens an in-memory connection, attaches, prepares `SELECT i FROM range(0, 4000000000) t(i)` and calls stream_arrow inside execute_guarded. It fetches once under catch_unwind and asserts the stream is live. It asserts the strong count is unchanged across t.cancel(). It drains at most 1024 fetches, reading each panic payload as &str or String and requiring "Interrupted". It prints the fetch number, and its doc comment carries lead-data's "does not pin" sentence.
- **Exit test:** a watchdog thread waits on `done_rx.recv_timeout(TEST_LIVENESS_DEADLINE)` and sets `fired` and interrupts only on Timeout. After execute_guarded the test drops done_tx, joins, and asserts `!fired` with the form's message. It has a short doc comment recording its M3.

**Green runs**
- **Build and head run:** `timeout 1200 cargo test --locked -p spatial-engine --lib` exited 0, 10m24s wall including the DuckDB build. `test result: ok. 222 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 5.00s`.
- **Head cancel module:** `timeout 300 cargo test --locked -p spatial-engine --lib cancel:: -- --show-output` exited 0. `test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 205 filtered out; finished in 0.24s`. The new test printed `fetch 1 failed with the interrupt`. The two sibling tests printed `ended in 129.2261ms` and `fell back in 131.0885ms`.
- **Head run at commit 2:** `timeout 300 cargo test --locked -p spatial-engine --lib` exited 0. `test result: ok. 222 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 8.59s`.

**Mutations**
Each ran at bff2da4b, whose cancel.rs is 8199105c0c52e8111a415512fa3837826d38553661fe1f41a3b79d9d98595d9f. Each was a module run of `cancel::` with a bound of 1200 s. A "restore" is cp from the saved copy, with the sha256 checked and the porcelain empty. Wall times are from start stamps and the log's mtime and include the rebuild.

| | Script (bytes, sha256) | What it changed |
|---|---|---|
| M4 | w-05-m4.mjs, 539, 665764cd2518c5502d76980a7b86cafd567a25b91840497b773d2df0d835657e | In cancel_inner, `h.interrupt();` became `let _ = h;`. |
| M5 | w-06-m5.mjs, 503, 08e48709b73bb3f2b237e8d2ec79e85896a10850efaa894eaab3e77f1ac05590 | The in-flight closure returns `Err::<(), duckdb::Error>(duckdb::Error::QueryReturnedNoRows)` after `query_begun()`. |
| M3 | w-07-m3.mjs, 942, a895760ed7cdaad8eb9b6e313f3e150cdbed64f5e4d85754d4a449f8fe9ca98e | The whole `let _ = std::thread::Builder::new()…spawn(move || loop {…});` block (17 lines) is deleted. |
| M2 | w-08-m2.mjs, 485, 540584155cdc381e22a8436dc3df3a9a5ab4fbc90ec3d48c84e0ecdc29b7f334 | The in-flight closure runs `let r = stmt.query_arrow([]); query_begun(); r`. |

- **M4:** exit 101, module "finished in 0.17s", about 26 s wall.
  - The new test FAILED at its drain bound at cancel.rs:622. The message was "no fetch of 1024 failed after the cancel: the first interrupt reached nothing". Every fetch returned Some.
  - The other 16 tests passed, including the in-flight test and both re-interrupter tests.
  - 16 passed, 1 failed.
- **M5:** exit 101, finished in 0.13s, about 29 s wall.
  - The in-flight test FAILED at cancel.rs:546, its first assertion, "an interrupt must fail the running query".
  - The other 16 passed.
- **M3:** exit 101, finished in 60.11s, about 91 s wall. This is the one M3 module run, taken once at a commit whose exit test carries the watchdog.
  - The exit test FAILED at cancel.rs:723 with "the re-interrupter must end the query before the liveness watchdog does".
  - a_cancel_landing_before_execution_begins_is_re_raised_once_it_has FAILED at cancel.rs:676, the same message. It printed `ended in 60.0046s`.
  - The new test and the in-flight test passed. Of 17 tests, 15 passed and 2 failed.
  - No test ran past about 60 s.
- **M2:** exit 101, finished in 55.83s, about 95 s wall.
  - The in-flight test FAILED at cancel.rs:547, its first assertion.
  - The other 16 passed.
- **Restores:** after each, the file matched 8199105c…595d9f and `git status --porcelain` was empty. The copies are w-16 (before M4), w-19 (M5), w-22 (M3) and w-25 (M2). No test process under the target was left running after any run.

**Checks**
- `cargo fmt -p spatial-engine -- --check` exited 0 at commit 1 and at commit 2.
- `node scripts/plan/verify-cites.mjs` exited 0 at both, with PASS.
- Numstat against 47adb348 at HEAD: 2/2 engine/README.md, 108/9 engine/src/cancel.rs. That is 121 changed lines, under 125. At commit 1 it was 4 plus 114, 118 lines.
- **Commit 1:** bff2da4b0aa917f3b73eb0aa505d924c106a57af, "test: engine/src/cancel.rs: a test pins the cancel's first interrupt outside the execute window; the in-flight test asserts DuckDB's interrupt; the exit test ends by a watchdog".
- **Commit 2:** 500e62dad10e222b9e8220231187a3a82dc059df, "test: engine/src/cancel.rs: the doc comments record the first-interrupt piece's mutations as observed". It touches only cancel.rs, comments only.
- **Push:** the one push, in its own call, no force. `47adb348..500e62da  cut/engine-cancel-first-interrupt-pinned-by-a-test -> cut/engine-cancel-first-interrupt-pinned-by-a-test`, remote https://github.com/<owner>/spatial-ide.git. No pull request was opened.
- At the end the working tree was clean (porcelain empty), and the PR 379 branch head was 47adb348 at the start.

**df, free MB on C: / D:**
- Before the first hold: 43039 / 50999.
- Before the head cancel run: 43384 / 49219. After it: 43385 / 49219.
- Before M4: 43380 / 49219.
- Before M5: 43387 / 49123.
- Before M3: 43385 / 49121.
- Before M2: 42994 / 49089.
- Before the commit-2 head run: 42983 / 48983.
- After the commit-2 checks: 42907 / 49015. C: stayed above 40960 throughout. No build went to C:.

**Pre-gate self-check**
- **Cross-module interfaces:** none touched. Every product line in cancel.rs outside the tests module is byte-identical, and so is everything else outside the two files.
- **Completion claims:** each rests on a named log in D:/wt-data/firstint (w-04, w-13, w-18, w-21, w-24, w-27, w-29).
- **Messages:** no user-facing message changed.
- **Assertions:** every required test reaches its intended assertion, shown by the red locations above. The model I observe myself running as is Sonnet 5.5. I received no model override or context handoff.
