RESULT: DONE — the drop-path test ordered at e2a007da3: the changed test green 20 of 20; M-1 red 3 of 3 M-2 red 3 of 3 M-3 red 3 of 3; files 2, lines 184; product lines changed 0; own process yes; an event missing with both orders right no

I had stopped at 182 lines, over the ceiling of 150, and went on by ADV-2026-12-30-32, which keeps the draft and sets the stop at 200.

**Head and state.** e2a007da32f1f11160f4d4255eaee1aec19621a6 on `cut/the-drop-path-test-is-ordered-by-the-producer`, published (the remote branch equals HEAD), worktree D:\wt\mc-build-1226 clean. No pull request opened.

**Files,** by `git diff --numstat 9bb14d4fb...HEAD`:
- kernel/tests/session_end_drop_path.rs, new: 116 added.
- kernel/tests/session_end_event.rs: 3 added, 65 removed (the moved test; the module doc now says where E4 is; in E1's doc the word "below" is gone, so no line is untrue).
- The measuring file is removed in this commit and cancels out. No workflow change is needed for CI to run the new target, by reading: it runs `cargo test --workspace`.

**Own process, why.** engine/src/trace.rs keeps one current trace per process (`static CURRENT`), every thread's mark goes into it, and an event names no stream. E1, E2 and E3 start producers, so one of theirs could stamp the `producer_finished` this test waits for.

**What the test does.**
1. Writes 5,000 features and opens the file.
2. Drains a first stream on the unchanged file and asserts it gives 3 batches (`MAX_QUEUED_BATCHES + 1`). The green runs show 3.
3. Starts the trace, then mints (which spawns the producer) and redeems the stream under test.
4. Changes the file's time.
5. Takes 2 batches; 1 stays for the queue. Never the last batch, never the terminal.
6. Waits for `producer_finished`, at most 60 seconds, then drops the source.
7. Asserts the event's reason and that there is exactly one. The half second is gone.

**Why neither order can happen.** (A): the producer's third send blocks until the first take, which follows the change, and its post-check runs only after that send returns. (B): the wait rests on `PRODUCER_FINISHED`, which is stamped after `record_source_changed` and after the terminal send; that send has a free slot because only 1 batch is queued. The first stream's producer cannot stamp into the trace: its sender drops only when its thread has ended, and the drain waits for that.

**Runs,** one hold, 2026-12-30T23:58:27Z to 2026-12-31T00:03:39Z; `T` is `cargo test --locked -p spatial-kernel --test`.

| Command | Begin to end (UTC) | Exit |
|---|---|---|
| `T session_end_drop_path` | 23:58:27 to 23:59:19 | 0 |
| `T session_end_drop_path an_end_on_the_drop_path_emits_once -- --exact`, 20 times | 23:59:19 to 00:00:09 | 0 each, "1 passed" each |
| `T session_end_event` | 00:00:09 to 00:00:26 | 0, 6 passed |
| M-1, the second command 3 times | 00:00:28 to 00:01:48 | 101 each |
| M-2, the same | 00:01:51 to 00:03:14 | 101 each |
| M-3, the same | 00:03:16 to 00:03:35 | 101 each |

`cargo fmt --all -- --check` exit 0. `node scripts/plan/verify-cites.mjs` exit 0, 00:09:12Z to 00:13:55Z.

**Mutations,** each restored to the same sha256 before the next.
- **M-1,** kernel/src/lib.rs, in `Drop for EngineSource`: removed `self.end_session_if_source_changed();`. Red at "one event, via the drop path: Timeout". sha256 b0ab4550271d.
- **M-2,** the new test file: the six lines that change the file's time (`std::fs::File::options()` through `.expect("touch mtime");`) moved from before the take loop to after the wait loop. Red at the same assertion. sha256 c35a9ee40ff4.
- **M-3,** the new test file: `features: 5_000,` became `features: 300,`. Red at "batches of the file", left 1, right 3. sha256 c35a9ee40ff4.

**The doc comment as committed:**
```
/// **An end on the drop path, once the producer has finished.** `Drop for EngineSource` looks once
/// at what the producer has recorded, so the test orders the producer before that look:
///
/// - The file gives one batch more than the queue holds (`MAX_QUEUED_BATCHES`), so the producer
///   cannot finish its last send, nor begin its post-check, before the test first takes a batch
///   of this stream, which it does after it has changed the file.
/// - The test takes all batches but one, which leaves room for the terminal, and drops the source
///   only after the producer's last mark, `producer_finished`, which follows its record of the
///   change. It never takes the terminal, so only `Drop` can end the session.
///
/// It claims nothing of a drop that comes before the producer has finished: `Drop` stays a best
/// effort there (`end_session_if_source_changed`, `kernel/src/lib.rs`). A half second of head
/// start, used before, did not order the post-check after the change.
///
/// RECORDED MUTATION, each observed three times over `a49f1bd7a`, on the uncommitted tree of the
/// commit that adds this paragraph, then reverted. `Drop for EngineSource` without its call of
/// `end_session_if_source_changed`: FAILED at "one event, via the drop path" (timeout). The change
/// of the file moved after the wait for `producer_finished`: FAILED at the same place.
/// `features: 300`: FAILED at the assertion on the batches of the file (1, not 3).
```

**For the gates.** The old E4 said the consumer walks away without pulling a batch. It now takes two and walks away without the terminal. Whether that still holds E4 is for the architect's read.

**Departures.**
- The recorded-mutation paragraph went in after the runs. The new file as run (c35a9ee40ff4) differs from the committed one (2c873a98c933) by those six comment lines only, checked by `diff`; nothing was compiled or run after.
- The cite check ran twice. The first log ends in PASS, but its exit code went to a background output file, which I may not open; the second wrote exit 0 to my log.
- I made one `echo` call with no purpose while the first cite check ran, against the one-way-to-wait rule.
- TMP and TEMP were not set by the script, as for commit 1. floor.sh exit 0 in each place (both drives above floor).
- The commit carries the `Claude-Session` line beside the model trailer, as recent commits do.

**Not checked.** CI on any system, so nothing about macOS or Linux; the workspace run; clippy; the mutation tool (`verify-mutation`), test-claim and quote checks. Logs, scripts and the old draft patch are in D:\wt-data\dp-build-1230.

REPORT PATH: state/consults/gates/2026-12-30-the-drop-path-test-ordered-by-the-producer-build-worker-report.md
No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
