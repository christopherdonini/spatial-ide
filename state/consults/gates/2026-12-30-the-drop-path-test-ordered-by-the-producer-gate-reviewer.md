VERDICT: PASS WITH NOTES — the drop-path test at e2a007da3, reviewer: (A) excluded yes; (B) excluded yes; E4 held yes; M-1 red 3 of 3; bounds kept 7 of 7; an end lost in the product hidden no; untrue clauses 0; blocking findings 0; files 2, lines 184; posture (a) changes nothing (b) changes nothing (c) changes nothing

`cut/the-drop-path-test-is-ordered-by-the-producer @ e2a007da32f1f11160f4d4255eaee1aec19621a6`. Correctness: none open. Evidence: none open. Documentation: two (D1, D2).

**1. (A) cannot happen.** It rests on these steps:
- `SkpHost::viewport_query` opens the stream, and `stream_inner` spawns the producer over `sync_channel(MAX_QUEUED_BATCHES)`.
- `flush` sends each batch with a blocking `tx.send`. The file gives three batches and the queue holds two, so the third send cannot return before a receive.
- Nothing between spawn and test receives: `StreamRegistry::mint` and `redeem` only move the source. The first receive is the test's first `next_into`, after `set_modified` has returned.
- `post_check_source` runs only after `produce` has returned, so after the third send.
- The first, counting stream speaks for the second: the product path uses `BatchCutPolicy::SizeOnly`, so the cuts follow the rows and no clock.

If something changes later:
- **`MAX_QUEUED_BATCHES`, or a policy giving another number of batches:** red by name, at "batches of the file".
- **The second stream alone giving fewer batches:** order lost, but the result is a red run or a true event, never a false green. **Giving more:** the producer stays blocked and the test ends at "no producer_finished in 60 s".
- **One silent case:** a product change that takes a batch ahead of the consumer (a prefetch in `mint` or `redeem`), or a queue no longer sized by the constant. No assertion covers it. It could bring back an occasional red, not a false green.

**2. (B) cannot happen.** In the producer's closure the order is `record_source_changed`, then `tx.send(Err(..))`, then the mark `PRODUCER_FINISHED`. Two of three batches are taken, so one slot is free for the end. The record and the trace are both behind a mutex, so a test that sees the mark also sees the record.

Whose mark is it?
- **The first stream's: no.** Its `tx` is owned by the closure and drops after the mark call. The test drains to `None` before `trace::start`, and with no trace a mark records nothing.
- **A neighbour's: no.** The file has one test, `watch_support` has none, and `PRODUCER_FINISHED` is stamped only in `engine/src/stream.rs`. A second producer-starting test in this file would break that; the module doc gives the reason for the separate target.

**3. E4 is held.** Same name, same two closing assertions, still an emission test. My M-1 changed one line in `Drop for EngineSource` in `kernel/src/lib.rs`. I made it print what the producer had recorded:

```
-        self.end_session_if_source_changed();
+        eprintln!("M-1: not looked at: {:?}", self.stats.source_changed_detail());
```

- Red 3 of 3, each at "one event, via the drop path: Timeout". Each run printed `M-1: not looked at: Some("{mtime}")`, so the producer had found the change and no event came.
- The second line, `None`, is the counting stream's own drop.
- Green once before and once after. sha256 of the file begins b0ab4550271d before and after; the tree is clean.
- M-2 and M-3: read in the worker's log, with each diff. Red 3 of 3 each, at the places named. The file as run differs from the committed one by the six comment lines only (checked by diff).

**4. A lost end is not hidden.** With both orders fixed, a missing event means a fault in the product: the post-check missed the change, the record was not read, or the event was not sent. The test then fails by name. No retry, skip or fallback swallows it.

Limit, not blocking: the test now calls `next_into` twice, so an event sent early, during a take, would also satisfy it. The old test made no such call. Today only `Drop` sends it, as M-1 shows. An assertion before `drop(source)` that the channel is empty would pin it; it is a code line, so I do not ask for it here.

**5. The bounds of ADV-2026-12-30-22 item 4:**
- **Tests alone:** kept.
- **No longer sleep:** kept. The half second is gone; a 5 ms poll ends at the mark.
- **No retry:** kept.
- **No skip:** kept.
- **No test set aside on one system:** kept, no `cfg`, no `ignore`.
- **No product line:** kept.
- **No workflow file:** kept.

CI needs no other change: "Product CI — Rust workspace" runs `cargo test --workspace --locked`, and the kernel crate finds test files by itself. Read at 00:34Z:
- **Pull request run 52868902436:** `cargo test --workspace (windows-latest)`, `L1 portable correctness · cargo test --workspace (ubuntu-24.04)` and `L1 portable correctness · cargo test --workspace (macos-latest)`, each success. In all three logs I found `test an_end_on_the_drop_path_emits_once ... ok`.
- **Push run 52868657332:** Ubuntu and Windows success. **Its macOS row had not ended.** Every other row of the pull request passed.

**6. The doc comments,** clause by clause:
- **New test:** true throughout. `Drop` looks once; one batch more than the queue; no post-check before the first take of this stream; the take follows the change; room for the end; the mark follows the record; only `Drop` can end the session (no watcher is armed, no later query is issued, the end is never taken); best effort before that; the half second did not order the check.
- **Recorded mutations:** true, with the tree named (`a49f1bd7a` plus the uncommitted tree), in the manner of E2 and E3.
- **Old file:** both changed comments are true. E1's own mutation still names E4 as going silent.
- **Left out:** that an immediate drop loses the race, and that no batch was taken. The first is covered by the sentence on what the test does not claim. The second no longer holds, and the pull request says so. No reader loses anything needed.

**7. What else changes.** The other six tests of the old file are untouched and pass. The two programs share a folder but no file: only the new one writes `e4.parquet`. The fixture writer makes the folder itself, so running first is safe. The test takes under a second here, about as long as before.

**8. The count,** `git diff --numstat fbece3da2...HEAD`: 116 added, then 3 added and 65 removed. 184 against 200; two files against three.

**9. Posture.** docs/09: changes nothing. How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. What the page may call: changes nothing.

**10. `node scripts/plan/verify-cites.mjs`:** exit 0, PASS.

**FINDINGS** (documentation; neither blocks, neither needs a re-gate; to settle before the merge)
- **D1. The new file's module doc names the form by its old path.** `governance/README.md` says to cite the new path. It resolves through `MOVED.tsv`, so no check fails. Not the human's wording. Exact first line of the module doc: "//! E4 of `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md` §4, in a target of its own: it reads a mark of". Clause check: the file is there, §4 holds the E4 row, and the rest is unchanged. The line runs a little past 100 columns; rustfmt does not reflow comments.
- **D2. This change makes one sentence of the SOURCE-WATCHER form out of date.** Its §4 places E1 to E4 in `kernel/tests/session_end_event.rs`. That form is append-only and outside this piece's scope. One line in this piece's closing amendment settles it: "E4 of `governance/forms/engine/SOURCE-WATCHER-PREREGISTRATION.md` §4 is now in `kernel/tests/session_end_drop_path.rs`; its name and its two closing assertions are unchanged."

**The pull request's text:** each sentence is supported. Two notes:
- The first paragraph can be read as saying that (A) caused the three red runs. Amendment 1 says the measurement does not show which case those runs met. Suggested addition after "What the measurement showed": "It does not show which order the three red runs themselves met; they printed no such lines."
- "Neither gate has read it yet" and the "Open" paragraph need updating before it leaves draft.

**Runs:** one shared hold, 00:31Z to 00:33Z on 2026-12-31. Logs and script in D:/wt-data/dp-build-1230/gate/r. floor.sh exit 0 first and last, and at both ends of the hold.

**NOT CHECKED:** the push run's macOS row to its end; M-2 and M-3 by my own run; the new test on macOS under a deliberately busy machine (the exclusion of (A) there rests on the code, not on repeats); clippy; `verify-mutation`, quote and test-claim checks by my own run; the lines quoted in Amendment 1 against the CI logs they come from.

REPORT PATH: state/consults/gates/2026-12-30-the-drop-path-test-ordered-by-the-producer-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
