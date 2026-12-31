VERDICT: PASS WITH NOTES — a failed connection at 6196fc02f, the commits after the gates, reviewer: only what was ordered yes; 20 of 20 green yes; P6 (iii) red as named yes; the note equal by script yes, its last sentence true yes; blocking findings 0; posture (a) nothing (b) nothing (c) nothing.

Reviewed: `cut/a-failed-connection-cancels-its-stream @ 6196fc02fb58ab752a92a117e1cc4023d35e6a0b`, against 63967e76f. The ruling's hash matches. Unless in quotation marks, the words are paraphrase.

**1. What changed.** Three commits, five files, lines added and removed:
- `docs/adr/ADR-019-control-plane-admission-tickets.md` 1 and 1: the note's last sentence (item 2)
- `frontends/shell/e2e/README.md` 1 and 1: F2 (item 3)
- `frontends/shell/e2e/failed-connection.mjs` 1 and 1: F2, a comment (item 3)
- `frontends/shell/src/streaming/failedConnection.test.ts` 3 and 0: one comment, one line in each P6 test (item 3)
- `kernel/src/skp.rs` 1 and 1: a comment (item 4)

Nothing else, and no product line. `git diff --check` is clean.

**2. F1.**
- **At the head:** 3 files, 20 of 20 passed.
- **My mutation:** `void skpCancel(stream)` to `await skpCancel(stream)` in that `catch`. Both P6 tests went red, each with "Test timed out in 5000ms."; the other 18 stayed green. So no test stays green that the comment P6 (iii) calls red. At the gated head this same mutation left all 20 green.
- **Is it a red that names the fault?** Only in part. It names the right two tests, not the fault; the comment P6 (iii) links the two.
- **Could a slow machine give it?** Only by stalling for the whole five seconds inside that test, which would fail any test here. Without a fault both tests end far inside the limit, and they wait on no real timer, network or file. I accept it.
- **The older P6 mutations still hold,** run again because both tests changed: (i) both red, no cancel; (ii) the guard red, the cancel after the request.
- Each mutation was taken back; porcelain empty after each.

**3. F2.** Both places have my words. They are true of `main` in the suite: `logOk` passes E1 when `closes` is null, and the last line then adds "; the log was not read".

**4. The kernel's comment.** My words, one line for one line, none moved. True: `viewport_query_mint` leases in `open_engine_stream` before it calls `tickets.mint`, so a failed lease never reaches that sweep.

**5. The note on ADR-019,** by my own script (note.py):
- The file at the base is a byte prefix of the head, so nothing above the note differs.
- Up to the last sentence the note equals the gated one, which I had matched to ADV-2026-12-28-04 item 3.
- The last sentence equals the ruling's fence, plus one newline. 750 bytes.

The new sentence, clause by clause:
- **"still waits for such a call":** true. Only `sweep_locked` removes by age, and only the registry's five methods reach it.
- **"for the close of its dataset's session":** true, and rightly without a condition. `close_dataset` calls `cancel_all_for_dataset`, which goes by the ticket's own dataset name, not by the generation map. It works after the session has ended too.
- **"for its end if that comes while the kernel still counts the ticket to the session":** exact. `end_generation` cancels the tickets that `invalidate` finds in the generation map. `prune_locked` drops one from that map after `TICKET_TTL` plus `TERMINAL_ENTRY_MAX_AGE`, but only when a call prunes. `invalidate` collects before it prunes, so an old ticket not yet pruned is still cancelled. "Still counts" says that; a number of seconds would not.
- **"or for the end of the process":** true.

**Does it leave out a way? I found none.**
- An end that cancels another ticket enters the registry and sweeps this one: that is "such a call".
- A reload or the page's end goes through `close_dataset`.
- A ticket minted while its session ends or closes is cancelled at once by `viewport_query_attribute`, and that request is answered with a refusal.
- A producer that ends by itself frees the connection, not the ticket; the note's third sentence covers it.

**6. The recorded runs.** Nothing here takes away from E1, E2 or the four suites. No product line changed; the suite changed in one comment; the kernel in one comment. Both E1 runs had read their log, so F2's new words do not touch them.

**7. Posture, for these commits.**
(a) docs/09: changes nothing.
(b) How the data plane admits a consumer: changes nothing. ADR-019's note describes and adds no rule; ADR-020 is untouched.
(c) What the page may call: changes nothing.

**Findings**
- Correctness: none. Architecture: none. Documentation: none. F1, F2 and F3 of my gate report are closed.
- **Evidence, does not block, no change asked:** the red of P6 (iii) is a time-out and does not name its fault. An assertion after `flush()` would, but that is another code line for a small gain.

**CI at this head:** the file, read 2026-12-30T18:01:44Z, shows 20 rows: 6 in progress, 14 queued, none ended. I claim nothing from it; it must end green before the merge.

**Not checked:** the whole shell suite, typecheck, cargo and `cargo fmt --check`; the other mutations of my gate; the plan's nodes, the amendment and the pull request's text.

**Final status:** head unchanged, porcelain empty at 18:05:31 UTC. The floor check ended 0 first and last. Scripts and logs are in D:/wt-data/cp-build-1230/after-gates/r. Nothing of mine runs.

REPORT PATH: state/consults/gates/2026-12-30-the-page-cancels-a-stream-whose-connection-failed-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
