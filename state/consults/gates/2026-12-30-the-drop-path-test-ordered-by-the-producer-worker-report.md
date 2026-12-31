RESULT: STOPPED — the drop-path test ordered at a49f1bd7a (no new commit; draft uncommitted): the changed test green 0 of 20; M-1 red 0 of 3 M-2 red 0 of 3 M-3 red 0 of 3; files 2, lines 182; product lines changed 0; own process yes; an event missing with both orders right no (nothing was run)

**Why I stopped.** The order's ceiling is 150 lines, and "Over it: stop." The draft, after rustfmt, is 182 against the measuring file's base:
- kernel/tests/session_end_drop_path.rs: 114 added.
- kernel/tests/session_end_event.rs: 3 added, 65 removed (the moved test, plus two doc lines that would no longer be true).

Moving the test counts it twice, so trimming does not reach 150. With every comment line removed it would be 160; also dropping the batch count, which the form requires, would save only about 6 more.

**Why it needs its own process.** In engine/src/trace.rs one trace is current per process (`static CURRENT`), every thread's `mark` goes into it, and an event names no stream. E1, E2 and E3 in the old file start producers, so one of theirs could stamp the `producer_finished` this test waits for, and it would drop too early.

**Your choice.**
1. Let the draft stand over the ceiling, recorded as class 8. I recommend this: it is the shape the form describes.
2. Keep the test in its old file and have it run its own body in a child process (the test binary again, with `--exact`). I expect that fits under 150, not measured. The form and order say an own-process test moves, so this needs them changed.

**What the draft does** (not compiled, not run; only rustfmt has read it):
1. Writes 5,000 features and opens the file.
2. Drains a first stream on the unchanged file, counts its batches, and asserts `MAX_QUEUED_BATCHES + 1`, which is 3. The 3 comes from reading the size-only batch policy; no run has shown it.
3. Starts the trace, then mints and redeems the stream under test (the mint spawns the producer).
4. Changes the file's time.
5. Takes 2 batches; 1 stays for the queue. It takes neither the last batch nor the terminal.
6. Waits for `producer_finished`, at most 60 seconds, then drops the source. The half second is gone.
7. Keeps the name and the closing assertions.

(A) cannot happen: the producer's third send blocks until the first take, which follows the change, and its post-check runs only after that send returns. (B) cannot happen: the wait rests on `PRODUCER_FINISHED`, stamped after `record_source_changed` and after the terminal send, which has a free slot because only 1 batch is queued. The first stream's producer is done before the trace starts, since its sender drops only when its thread ends.

**The doc comment as it stands:**
```
/// **An end on the drop path, once the producer has finished.** `Drop for EngineSource` looks once
/// at what the producer has recorded, so the test orders the producer before that look:
///
/// - The file gives one batch more than the queue holds (`MAX_QUEUED_BATCHES`), so the producer
///   cannot finish its last send, nor begin its post-check, before the first `next_into`, which
///   comes after the file is changed.
/// - The test takes all batches but one, which leaves room for the terminal, and drops the source
///   only after the producer's last mark, `producer_finished`, which follows its record of the
///   change.
///
/// It claims nothing of a drop that comes before the producer has finished: `Drop` stays a best
/// effort there (`end_session_if_source_changed`, `kernel/src/lib.rs`). A half second of head start,
/// used before, did not order the post-check after the change.
///
/// RECORDED MUTATION, each observed red on the tree of the commit that adds this line, then
/// reverted: `Drop` without its call of that function, and the change of the file moved after the
/// wait, fail at "one event, via the drop path"; `features: 300` fails at the number of batches.
```
**The RECORDED MUTATION paragraph is not yet true:** none of the three has been run. It must not be committed until they are.

**State of the worktree.** HEAD a49f1bd7a; the measuring file's removal staged, the new file intent-to-add, the old file modified. A copy of the whole draft: commit2-draft.patch in the piece's folder, 16950 bytes, sha256 c2ed21e95ac838660c7a2628073b02f25cdb2f58dba425b73b505baa3aed36cd.

**Runs and mutations:** none; no hold taken. The only checks: `cargo fmt --all -- --check` exit 0, and floor.sh exit 0 (both drives above floor) near the start and as the last command, 2026-12-30T21:37:39Z. It was not literally my first command: I checked the order file first.

**Not checked or done:** compile, the twenty runs, the whole `session_end_event` target, M-1 to M-3, verify-cites, commit, publishing, any pull request.

Order file (7159 bytes) and amendment (8425 bytes) matched their sha256.

REPORT PATH: state/consults/gates/2026-12-30-the-drop-path-test-ordered-by-the-producer-worker-report.md
No call was refused.

---

*Filed by the custodian as the worker gave it, with two paths of the machine written shorter. The worker calls the overrun class 8; for a short form it is class 6.*
