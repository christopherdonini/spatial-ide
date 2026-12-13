# b2-piece-1c-step-3-recovery-offer: the reviewer's narrow read of recover's second pass at ffef215f

*Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-12-01T14:57:27Z, and its message was received before 2026-12-01T15:09:34Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T14:57:22Z to 2026-12-01T15:08:09Z, 91 on claude-opus-5-5; its calls: Bash 72, Read 36, SubagentHandback 1; 36 of its calls name the main checkout only as the shell's starting folder. 24834 bytes, sha256 7147018bfffed7b6dafe311574b2bd00d717a5a6ffaeef421cd8397f56ffd1b7. Its words are the reviewer's. This read is no gate verdict and takes no gate-log row.*

---

NARROW READ: recover's second pass ffef215f (reviewer): reds K-C47 certain, K-C48 certain, S-12b certain, mutants 4 certain / 0 not; locks sound; shell one line per offer; words equal; counts right; suites 5 named; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 2, 0 stopping — cut/b2-piece-1c-step-3-recovery-offer @ ffef215faf2a6291701f5d2d16055fc099cb9d9c

**Summary.** Neither finding stops the port. F1 is a Documentation finding: a case outside ordinary use that should be recorded in a source comment. F2 is an Evidence note: the order of the two reads is proven by reading the code, not by a test. Everything below is paraphrase unless it is marked verbatim.

**Checks of HEAD and porcelain**
- **Before I read:**
  - `git -C D:/wt/recov rev-parse HEAD` printed ffef215faf2a6291701f5d2d16055fc099cb9d9c.
  - `git -C D:/wt/recov status --porcelain` printed nothing.
  - D:/wt/read-1201h is at 354305fd1c6a1c3ef4dfffe4eb8a89b1720dd399.
- **At the end:** the same three results. `branch --show-current` gives cut/b2-piece-1c-step-3-recovery-offer.
- **What I wrote:** only these files in D:/wt-data/recov-nr4-1201: nr-01-words.mjs, nr-02-words.log, nr-03-numstat.log (the numstat's output), nr-04-counts.mjs and nr-05-counts.log.
  - I wrote nothing in D:/wt/recov, D:/wt/read-1201h or D:/wt-data/recov/pass2-1201. That last folder still holds its 43 entries.
  - I made no git write, ran no cargo, npm or e2e suite, and made no mutation.
- **The diff:** by git, d59ac680 to ffef215f is five commits over five files, 141 lines in and 28 out.
  - `kernel/src/recovery.rs` has the same blob, b23fb3d0, at d59ac680 and at e6dc1628.
  - It has the same blob, e015aef5, at ea908c70 and at ffef215f.
  - `kernel/tests/recovery.rs` is unchanged from e6dc1628 to ffef215f.
  - `RecoveryOffer.tsx` has the same blob, 97ee11a6, at d59ac680 and at 170bb0f9.

---

**1. The reds**

- **K-C47 is red by assertion, and the red is certain.**
  - Where: `kernel/tests/recovery.rs`, line 1090. The assertion is at line 1102.
  - The setup is in two helpers:
    - lines 1049 to 1062: R0 saves the project with no step, and the test asserts the root is empty. R1 reopens the project, takes one step and is dropped, and the test asserts one `unsaved-` record.
    - lines 1066 to 1080: R2 reopens the project. R2 does not hold the project's record, so the reopen is not bound (`kernel/src/session_history.rs`, lines 404 to 410). R2 steps, which creates its own `unsaved-` record, then saves. The save moves that record to the project's `<hex>` folder under the state lock (lines 365 to 393). The new history file is locked before the rename (lines 568 to 572) and becomes `rec.history` (line 383).
  - At e6dc1628 the twin check runs as follows (`kernel/src/recovery.rs`, lines 744 to 751 at d59ac680, which has the same blob):
    - it sees the `<hex>` folder;
    - that folder's `locations.json` has the same bytes as the record's (same identity, same absolute path);
    - `candidate` probes the folder (line 502), and the probe meets R2's own lock, so it is `Busy`, then `Locked`, then `recoverable_record_locked`.
  - Everything is sequential on one thread, and the lock lives as long as R2's recorder.
  - p-03 shows the failure at 1102:5, `left: Err("skp.recoverable_record_locked")` (verbatim). It is the final assertion: the earlier assertion that the start offers R1's record passed.
- **K-C48 is red by assertion, and the red is certain.**
  - Where: line 1114, with the assertion at line 1126.
  - The state is the same. The second `list(None)` walks and takes R1's record, which is unlocked because R1 was dropped.
  - At e6dc1628 `dedupe` probes the held `<hex>` folder, gets `Busy` and then `Locked`, and the listing gives `more = true` with the record withheld (lines 584 to 593).
  - p-03 shows `left: ([], true)` (verbatim) at 1126:5.
- **S-12b is red by assertion, and the red is certain.**
  - Where: `frontends/shell/src/project/RecoveryOffer.test.tsx`, line 257, with the assertion at line 266.
  - The list is a promise the test controls, and `mount()` does not use strict mode.
  - `root.render(null)` runs the cleanup, which sets `current` to false, inside `act`, before the test calls `refuse`.
  - At 170bb0f9 the code is d59ac680's (same blob). Its refused branch returns first when `current` is false, so no line is written.
  - p-27 shows the failure at 266:86, `expected [] to deeply equal [ { …(2) } ]` (verbatim).
- **The four mutants. Each red is certain.**
  - **M-K47** (`p-09-mut.mjs`): its Old is the 8-space twin-check pair of lines, which counts 1 and is distinct from the 4-space pair in `dedupe`. The mutation is `|| true` in the twin check's `retain`. That is exactly the twin check's behaviour at d59ac680, so K-C47 is red for the reason above. K-C48 never calls Recover. p-14 shows `29 passed; 1 failed` with K-C47 failing at 1102. The restore matched sha 4db0321e (p-15).
  - **M-K48:** `|| true` in the `retain` of `dedupe`.
    - K-C48 is red as above.
    - K-C47 stays green. Its first listing runs before any `<hex>` folder exists, and its Recover goes through the twin check, which this mutant does not touch.
    - p-17 shows `29 passed; 1 failed` with K-C48 failing at 1126. The restore was checked by sha (p-18).
  - **M-S12a:** the ref test is removed, and S-12a runs in strict mode.
    - The two calls of the effect both get the mock's refusal, and both write a line. So the logs hold two entries every time.
    - The test's own precondition at line 251 (`[null, null]`) shows that both calls ran.
    - p-33 shows the failure at 252:60.
  - **M-S12b:** `!current ||` is added.
    - S-12b's offer is unmounted, so its handler returns first, as at d59ac680.
    - S-12a stays green: in strict mode the second call's `current` is true.
    - p-36 shows the failure at 266:86.
  - The restores in p-34 and p-37 match a38ffe75, which is the sha256 of `git show ffef215f:…/RecoveryOffer.tsx`.
- **Can any of these tests pass or fail by timing? No.**
  - K-C47 and K-C48 use no thread, sleep or time bound.
  - Other tests in the same binary run in parallel. The shared `GATE` can only make one of these tests wait, and nothing bounds that wait.
  - Each test has its own site folder (`kc47`, `kc48`).
  - S-12a and S-12b settle in microtasks before `settle()`'s first zero-delay tick (test file, line 100).

**2. Way 1 and the locks**

- **At the call in `dedupe`** (`kernel/src/recovery.rs`, line 457, reached from line 584):
  - **Is the state lock already held up the stack? No.** In `list_recoverable` the guard taken at line 565 is a local of the block at lines 564 to 571, and it is dropped at the end of that block. The product caller holds no lock: `frontends/shell/src-tauri/src/commands.rs`, line 308, runs the listing on `spawn_blocking`. A std `Mutex` is not re-entrant, but nothing on this thread holds it, so this cannot deadlock.
  - **Is the gate held? Yes.** The gate is taken at line 563 and dropped at line 611, and line 584 lies between them. So the order is the gate and then the state lock.
  - **Is the state lock released before any probe? Yes.** `held_names(&lock(state))` is a temporary inside a `let` initializer, so the guard is dropped when line 457 ends. The probes happen afterwards, in `verdict_of` and `candidate` (lines 463, 482 and 502). `hex_folders`, which reads `metadata`, runs before the lock (line 454). The header's rule at line 22 holds.
- **At the call in `twin_check`** (line 745, reached from line 704):
  - **Is the state lock already held? No.** `reserve` returns after its guard drops (lines 621 to 631), and `_reserved` holds no guard. The product callers run on `spawn_blocking` (commands.rs, lines 361 and 383).
  - **Is the gate held? Yes.** It is taken at line 685 and dropped at line 706, and line 704 lies between them.
  - **Is the state lock released before any probe? Yes.** The guard drops when line 745 ends, and the probe is reached from line 748.
- **Amendment 56 item 2's order holds on every path.**
  - `GATE` is taken only at lines 563, 644 and 685.
  - No code takes `GATE` while it holds the state lock. The two new takes of the state lock are both inside the gate.
  - The only other caller of `dedupe` is K-C27 (line 1192), a test that holds neither lock.
  - The proofs' helper holds the state lock only until it sees the gate, and drops it before the join (lines 1294 and 1295). So the second take of the state lock by the listing or by Recover waits at most until that drop. Under M-K44 the drop comes when `SEEN_WITHIN` runs out.
  - All file locks are `try_lock`.
- **What reading the folder names first and this run's names second protects against.**
  - This run creates or moves a `<hex>` record entirely under the state lock:
    - `record_step` creates and pushes under one lock (`kernel/src/session_history.rs`, lines 315 to 328);
    - `adopt_project` creates the folder, writes and renames the file, and updates `rec.dir`, all under one lock (lines 365 to 393; `copy_under` at lines 561 to 572);
    - a Recover at a project's open keeps the name in `reserved` from `reserve` until its push.
  - **Under the coded order:**
    - A save that finishes before the folder read: its folder is in both lists, so it is removed.
    - A save that starts after the folder read: its folder is not in the folder list, so there is nothing to probe.
    - A save in progress during the folder read, when `hex_folders` sees the new folder: the read of this run's names waits for the state lock until the move ends, so it contains the name.
    - A move that fails and removes its folder: the folder is then either gone or has no history, so it is `Offer`.
    - So no folder of this run's is ever probed as a candidate.
  - **Under the reverse order** (this run's names read first):
    - A save that completes between the two reads leaves its `<hex>` folder in the folder list but not in this run's names.
    - That folder is probed, meets this run's own lock, and gives `Busy` and then `Locked`.
    - So a start withholds the record and sets `more`, and Recover refuses it as `recoverable_record_locked`. That is the fault way 1 removes, left open in a window.
  - **One residue I name, not count:** `end_session` takes the records out of the state and then drops each history (lines 450 to 453). A listing running at normal end could meet a lock that is no longer among this run's names. That happens only at exit.
- **The case the header names: a twin that this run holds, then not seen.**
  - **A failed removal in this run's own save** (session_history.rs, lines 383 to 387):
    - The old handle is dropped at line 383, so the leftover `unsaved-Z` is unlocked and is no longer among this run's names.
    - After a reload (Ctrl+R or F5), the start's walk takes Z. `dedupe` removes the held `<P>` from the candidates, so Z gets `Offer` and is listed.
    - Recover of Z passes the twin check and runs `adopt_new`. The result is a second open, carrying the same changes, held by this run beside `<P>`.
    - Nothing is lost, and Discard of Z only removes a leftover.
  - **A crash inside a save's move in an earlier run:**
    - This run comes to hold `<P>` only by recovering it at P's open.
    - Then, after a reload, Z is listed, and Recover recovers the same changes a second time. This is ADV-2026-12-01-15 item 5's stated cost.
  - **Is anything written or offered wrong beyond what the header and SKP-V0 now say? Yes, one thing:**
    - In the failed-removal case the listed entry is this live run's own record.
    - SKP-V0 §13.3's first sentence says a start lists the `unsaved-` records of runs that ended without `end_session`. That is untrue for this entry.
    - The heading R-S1 presents it as a session that did not close normally.
    - It needs a failed `remove_file`, so ordinary use does not reach it (F1).
    - Before way 1 the same case was withheld with `more`, or refused as locked "another window", which was no truer.
  - **A note, not a finding:** `held_names` also returns reserved names (line 544).
    - So the header's "takes a project's record this run holds for no twin" (verbatim) also covers a record this run is working on.
    - That clause is incomplete, not untrue.
    - The difference shows only for a twin check that runs while a Recover at a project's open holds its reservation. That is timing inside one round trip, and in ordinary use the answer is the right one, `Offer`.
- **Does K-C27 still ask what it asked? Yes.**
  - Its call changed only in its text (line 1192), and its assertion `assert_eq!(verdicts, [Verdict::Locked])` (line 1193) is unchanged.
  - Its twin, `"2"×32`, is locked by the test's own handle. That name is not among the rig recorder's names, which hold only its own `unsaved-` record. So the probe still gives `Busy`.
  - It still tests that `dedupe` reads the `<hex>` side itself, after the walk.
- **Caller rule.** No `pub` item, option or callback is added.
  - `dedupe`'s new `state` parameter has its product caller at line 584.
  - The `retain` in `twin_check` is reached from line 704 through commands.rs, lines 361 and 383.
  - The shell's `logged` ref is used by product code (`RecoveryOffer.tsx`, lines 144, 154 and 155).
  - The two test helpers are test-only, as test helpers are.
  - Nothing here lacks a product caller.

**3. The shell's part**

- **Strict mode and the ref.**
  - The product mounts under `React.StrictMode` (`frontends/shell/src/bootstrap.tsx`, lines 26 to 29), and React is ^18.3.1.
  - In development React 18 runs the effect, then its cleanup, then the effect again, on the same committed fiber. So both runs read and write one `logged` object.
  - S-12a is green, and red under M-S12a. That shows the two calls share one ref and write one line.
  - The production build does not run effects twice.
- **Can a later offer's line be swallowed by the ref? No product path does this.** ADV-2026-12-01-17 item 6 holds for every offer the product can mount.
  - The effect depends only on `[projectDataset]` (line 164). So inside one mounted instance the list is asked again with `projectDataset` unchanged only by strict mode's second run in development, which is the case the ruling covers.
  - The start instance always has `null` (`frontends/shell/src/App.tsx`, line 2337).
  - The at-open instance is keyed by `projectOffer` (line 2338). A new dataset therefore remounts it, with a fresh ref. A real unmount and remount also gives a fresh ref.
  - **The one case it would not hold:** a single instance whose `projectDataset` went D, then E, then D, with D's first list refused and E's not refused. The second D's line would then be swallowed. The key at line 2338 and handles that are never reused leave that case unreachable.
  - A failure that is not a typed refusal returns before it sets the ref (line 154). So it cannot block a typed refusal's line in the other strict-mode call.
- **The `null` and `undefined` values of the ref.**
  - `undefined` means that nothing has been logged by this instance.
  - `null` means that the start offer's refusal has been logged.
  - A string means that the refusal for that open's dataset has been logged.
  - The `undefined` sentinel is needed. If the ref started at `null`, the start offer's first refusal would be suppressed, because `null === null`.
- **The fulfilled branch is unchanged, and no state update after unmount was added.**
  - The diff leaves line 152 (`current && setListed(…)`) as it was.
  - The refused branch (lines 153 to 158) calls only `shownRefusal`, `formatRefusal` and `logSessionEvent`. None of these sets this component's state.
  - The cleanup is unchanged (lines 160 to 162), and the ref is not reset in it. A reset there would break the strict-mode case.

**4. The words**

- **Script:** D:/wt-data/recov-nr4-1201/nr-01-words.mjs, 4900 bytes, sha256 40dd3d62f63516c7215b193f6359be1a972d165187be33de8e77cf90330b1708. I printed both before it ran.
- **Result:** D:/wt-data/recov-nr4-1201/nr-02-words.log, exit 0, `WORDS-EQUAL`.
- **Method.** The script counts each Old and New in `git show` of d59ac680, ea908c70 and ffef215f.
  - Blocks of whole lines are counted only where they start a line.
  - Old and New come from the records at 354305fd: ADV-2026-12-01-15's three text fences, the three fences under "**8. Findings**" in the narrow read of d59ac680, and ADV-2026-12-01-18's two fences.
  - In the F1 to F3 fences I kept the read's 4-space list indent. It is also the Rust test module's own indent.

| Place | Old (d59/ea9/ffe) | New (d59/ea9/ffe) |
|---|---|---|
| ADV-15 item 7, header, 4 whole lines | 1/0/0 | 0/1/1 (388 B) |
| ADV-15 item 7, comment above `twin_check`, 2 whole lines | 1/0/0 | 0/1/1 (202 B) |
| ADV-15 item 7, SKP-V0 row, one span | 1/0/0 | 0/1/1 (52 B) |
| F1, K-C44a's doc | the two quoted Old spans: 1/0/0 each | 0/1/1 (615 B) |
| F2, `SEEN_WITHIN`'s doc | the quoted Old span: 1/0/0 | 0/1/1 (289 B) |
| F3, `ONE_AT_A_TIME`'s doc | the old second line, taken from d59ac680's code because the read quotes no Old span: 1/0/0 | 0/1/1 (402 B) |
| ADV-18 item 4, the added sentence on a start | anchor present 1/1/1 | sentence 0/0/1; the anchor, one space and the sentence 0/0/1 |
| ADV-18 item 4, step (3) | 1/1/0 | 0/0/1 (95 B) |

- `protocol/skp/src/v0/error.rs` and `formatRefusal.ts` are not in the diff.
- **The comments the worker wrote in its own words are true against the code.** Each was checked:
  - **`dedupe`'s doc** (lines 450 to 452): the code reads `hex_folders`, then this run's names under a brief lock, then the `retain`.
  - **The two test helpers' docs and the docs of K-C47 and K-C48** (`kernel/tests/recovery.rs`, lines 1043 to 1065, 1082 to 1088 and 1109 to 1112):
    - "R0 … leaves no record" is asserted.
    - The reopen is unbound and then moved by the save, as section 1 above traces.
    - "from the lock that this run's own history holds" (verbatim) is the lock the copy takes at session_history.rs, line 568.
    - "no timing is in it" is true.
  - **The ref's comment** (`RecoveryOffer.tsx`, line 143) and **the effect's comment** (line 148): true. The effect's "A typed refusal writes one … line" is per offer, and the ref's comment gives the strict-mode case.
  - **The recorded-mutation comments of S-12a and S-12b** (test file, lines 240 and 256) match p-33 and p-36.
- **A note, not a finding: a loose clause that was already there.** §14.3's "a twin another run holds, `…_locked`" (verbatim) is looser than the code.
  - `Locked` comes for any candidate with the same `locations.json` whose lock another run holds, and the first step is not read.
  - The row for `skp.recoverable_record_locked` says this exactly.
  - The clause was "a twin a live run holds" before this pass, and the words are the advisor's.

**5. The counts**

- **Run:** `git -C D:/wt/recov diff --numstat 97e2156d...ffef215f`, saved as nr-03-numstat.log, 410 files.
- **Sums:** by nr-04-counts.mjs (1781 bytes, sha256 2b6953b6d2419b90f49de959c88a9c75e16b0528f246cc450dffccfaa159ef19), log nr-05-counts.log, exit 0.

| Group (figure) | ea908c70 | ffef215f |
|---|---|---|
| kernel product (1,620) | 1,605 | 1,605 |
| kernel tests (1,510) | 1,454 | 1,454 |
| protocol (335) | 325 | 325 |
| shell product (528) | 396 | 399 |
| shell tests, §2.11's list | 490 | 503 |
| shell tests, the larger count (550) | 508 | 521 |

- **Amendment 63 item 2's figures are right.** Each group is within its figure.
- The two shell groups grew by 3 + 13 = 16, against 60.
- The tests group grew by 13, against 42.
- SKP-V0's two edits change lines the branch had added, so protocol stays at 325.

**6. The port**

- **`recover.mjs`** reads the offer at a start: `readOffer` (lines 181 to 197), then Recover (line 205) and Discard (line 234).
  - Its checks run through way 1's code: the listing's `dedupe` and Recover's `twin_check`.
  - They cannot change outcome. RUN-1 is a plain open that never saves, and the test asserts one `unsaved-` folder and nothing else (line 172). With no `<hex>` folder in the store, the `retain` removes nothing.
  - No check reads a `recover-list-refused` line.
  - The pass can neither turn it red nor hide a red.
- **`second-open.mjs`**, **`project.mjs`**, **`reopen.mjs`** and **`admission-remediation.mjs`** read nothing of the offer. As before, none has a `.recovery-*` selector. For each:
  - Way 1 does not touch the at-open arm, which already skips this run's names (`recovery.rs`, line 599).
  - `second-open`: A records no step, so no record exists.
  - `reopen`: by R6 this run holds `<P>`, so P's open lists nothing (line 275, against `recovery.rs`, line 599).
  - `project` E-1 reloads (line 414). It saves with no step, so its start list after the reload takes only this run's own names, which are skipped, and that list holds no entry.
  - **The shell's line.** An at-open list refused after its offer unmounts now writes one `recover-list-refused` line and one `binding_log_session_event` row in the Console (`frontends/shell/src/diagnostics/log.ts`, lines 20 to 31). This is as at 2b18cdad, under which the earlier series ran these suites green.
    - None of these suites reads the session log.
    - `reopen.mjs` finds Console rows by their header and request text (lines 157 and 177). The rows "after it" counts are report text only (lines 270 and 285).
    - `console.mjs` and `command-bar.mjs` count such rows as the stream kind and open no project.
    - So the pass cannot turn any of them red or hide a red.
- **No e2e suite reads a `recover-list-refused` line** (by git grep).
- **The suites the port's series should carry:** `recover`, `second-open`, `project`, `reopen` and `admission-remediation`, five in all.

**7. The posture (ADV-2026-11-29-06)**

- **(a) What docs/09 covers: changes nothing.**
  - The pass adds no grant, socket, network, credential, telemetry or predicate path.
  - A Recover now accepted in the held-`<P>` case opens the data through the same `adopt_new` path as any other Recover.
  - The shell logs one line in a case where d59ac680 logged none, and removes no line.
  - What would refute this: a reading that docs/09's "Every action by a user, plugin, or AI agent is attributable and logged." (line 5, verbatim) requires more than the existing Console row for a Recover that this pass newly accepts. Or a diff line that adds network, a grant or a credential, or removes a log line. None is in the five files.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.**
  - No file under `protocol/data-plane` or `src-tauri` changed, and no ticket or origin code changed.
  - The SKP-V0 edits are control-plane prose in §13.3, §14.3 and one row.
  - What would refute this: any change to a ticket, an origin or the data-plane session. There is none.
- **(c) What the page may call: changes nothing.**
  - No `#[tauri::command]` and no `capabilities/` file changed.
  - The page calls `list_recoverable` and `binding_log_session_event`, as it already did.
  - What would refute this: a new or changed command, a capability file, or a new `invoke` name in the diff. There is none.

**8. Findings**

- **F1 (Documentation; must-fix before the merge; does not stop the port).**
  - **The defect:** under way 1, an `unsaved-` record that this run's own save failed to remove is listed at a start after a reload. The mechanism is in `kernel/src/session_history.rs`, lines 383 to 387, with `recovery.rs`, lines 457 and 458.
  - **Untrue for that case:** SKP-V0 §13.3's first sentence, which says a start lists the records of runs that ended without `end_session`.
  - **Not covered:** the new sentence that follows "it is offered at the project's open." covers the listing but not whose record it is.
  - **Reach:** it needs a failed `remove_file`, so ordinary use does not reach it. Under the wording-blocks rule it does not block.
  - **The fix:** record it in the source comment of that §13.3 sentence. Name R-S1's heading for this case on the P6 list, with what the twin-check node already sends there.
  - **Whose words:** by my read the sentence is not the human's; the custodian should confirm.
- **F2 (Evidence; does not stop the port).**
  - **The gap:** no test proves the order "folder names, then this run's names" (ADV-2026-12-01-15 item 5).
  - K-C47 and K-C48 each finish the save before either read, so a mutant that reads this run's names first stays green in both.
  - A certain red would need a pause between the two reads, which no product lock gives.
  - **The fix:** the closing amendment and the gates' run parts should cite this read, section 2, for the order, not K-C47 or K-C48. No new row was asked for.

REPORT PATH: state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-second-pass-at-ffef215f-reviewer-narrow-read.md
