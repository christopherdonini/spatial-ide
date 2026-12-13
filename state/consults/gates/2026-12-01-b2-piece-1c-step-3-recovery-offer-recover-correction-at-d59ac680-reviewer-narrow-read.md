# b2-piece-1c-step-3-recovery-offer: the reviewer's narrow read of recover's correction, at d59ac680 (Amendment 56 item 6)

*Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-12-01T13:04:51Z, and its message was received before 2026-12-01T13:17:22Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T13:04:45Z to 2026-12-01T13:16:07Z, 105 on claude-opus-5-5; its calls: Bash 96, Read 22, SubagentHandback 1; 48 of its calls name the main checkout only as the shell's starting folder. 22793 bytes, sha256 82f20c3354ed91b937e51f77af95185f07040310c2eb8862518b69680cf386a9. Its words are the reviewer's. This read is no gate verdict and takes no gate-log row.*

---

NARROW READ: recover's correction d59ac680 (reviewer): reds K-C44a certain, K-C45 certain, K-C46 certain, S-12 certain; departure 1 keeps item 2; words equal; suites 5 named; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 5, 0 stopping — cut/b2-piece-1c-step-3-recovery-offer @ d59ac680200dafb23ac1cfdb1288831163ea31a7

**Summary.** None of the five findings stops the port. Four are about words: three doc comments the worker wrote and one sentence in the advisor's ruled header. The fifth is an Evidence point: K-C44a proves less than its row claims. Every Documentation finding is must-fix before the merge.

**Checks of HEAD and porcelain**
- **Before I read:**
  - `git -C D:/wt/recov rev-parse HEAD` printed d59ac680200dafb23ac1cfdb1288831163ea31a7.
  - `git -C D:/wt/recov status --porcelain` printed nothing.
  - D:/wt/read-1201h is at 3e7609fadc4bab2d28881ab347e54bb3eba17bd5.
- **At the end:** the same three results.
- **What I wrote:** only D:/wt-data/recov-nr3-1201/nr-01-words.mjs and D:/wt-data/recov-nr3-1201/nr-02-words.log. I wrote nothing in D:/wt/recov, D:/wt/read-1201h or D:/wt-data/recov/corr-1201, and made no git write.
- **Diff checked:** by `git diff --stat 2b18cdad d59ac680`, six files changed, 240 lines in and 9 out.

---

**1. Each proof's red (Amendment 56 item 6)**

How the three kernel proofs work: the helper `taken_before_the_state_lock` (`kernel/src/recovery.rs`, lines 1273 to 1290) holds the recorder's state lock. It runs the call on a second thread and polls `GATE.try_lock()` until it sees `WouldBlock`, or until `SEEN_WITHIN` (10 s, line 1262) runs out. Then it releases the state lock and joins the call.

- **K-C44a's red is certain** (`kernel/src/recovery.rs`, line 1301; first assertion at line 1311).
  - Under M-K44, `list_recoverable` takes no gate. It runs to `lock(&self.state)` (line 562) and blocks on the lock the test holds.
  - So the gate can be seen taken only if some other code in the same test process takes it during the 10 s. At d59ac680 no other code does:
    - Under `kernel/src`, the only calls of the three entry points are the three proofs (lines 1307, 1354 and 1382).
    - Those three proofs run one at a time under `ONE_AT_A_TIME` (lines 1258, 1302, 1349 and 1377).
    - K-C27 and K-C42 call `walk`, `dedupe` and `adopt_new` directly, and none of these takes the gate.
  - So `seen` is false on every run, and the test fails at line 1311 once the 10 s bound runs out. The worker's c-11-mk44-lib.log shows this at the mutant's line 1309 (line 1311 at HEAD, shifted by the two removed lines), in 10.39 s.
- **K-C45's red is certain** (line 1348; first assertion at line 1361).
  - Under M-K45, `recover_session` blocks in `reserve` at the state lock (line 619) without having taken the gate. Same reasoning as K-C44a.
  - c-13-mk45-lib.log shows the red at mutant line 1359, in 10.40 s.
- **K-C46's red is certain** (line 1376; first assertion at line 1384).
  - Under M-K46, `discard_recoverable` blocks in `reserve` the same way.
  - c-14-mk46-lib.log shows the red at mutant line 1382, in 10.41 s.
- **S-12's red is certain** (`frontends/shell/src/project/RecoveryOffer.test.tsx`, lines 240 to 254).
  - Strict mode runs the mount, the cleanup (which sets `current` to false; `frontends/shell/src/project/RecoveryOffer.tsx`, line 158) and the second mount synchronously, in one commit.
  - The list call is reached only through `Promise.resolve().then(...)` (lines 147 and 148), and the mock throws asynchronously. So both rejections arrive after the first closure's `current` is already false.
  - Under M-S12 both rejections log, and the line count is two every time. The precondition `[null, null]` (line 251) confirms the effect ran twice. c-15 shows the red.
- **Can a green fail by timing?**
  - **K-C44a, K-C45 and K-C46:** the only bound in their green is that the spawned thread must reach `lock(&GATE)` within 10 s of the spawn. Before the gate it runs only `check_version`, plus `shape_of` or the catalog lookup.
    - On a loaded machine this is very unlikely: the polling thread only yields, and the call needs a few microseconds of CPU. It would take about 10 s of thread starvation (a suspended VM, a debugger pause, heavy paging). I cannot put a number on it.
    - If it happened, it would show as a false red at the same `assert!(seen, …)` as the mutation's red, with the same message.
    - The checks that the gate is free after the call returns (lines 1323, 1334, 1367 and 1390) are certain, because the call drops its gate before returning and the join orders the two.
    - c-06 has the whole lib binary (201 tests, run in parallel) green in 7.19 s.
  - **S-12:** its green has no time bound beyond `settle()`'s four zero-delay ticks (test file, line 98), and the rejections settle in microtasks before the first tick.
- **K-C44b is not a proof** (`kernel/tests/recovery.rs`, lines 1012 to 1042).
  - **Green:** over 200 rounds, two listings released together on one shared recorder both offer the record. This is consistent with the gate serializing them. It also shows that, on this machine, one listing's lock released by `drop(taken)` was free to the next listing.
  - **Under M-K44:** red at round 1, listing 0 (c-12). At the red commit, red at round 1, listing 1 (c-03). This shows the in-process race is reachable at once in this rig. Because a green under the mutation is possible, the result is behaviour, not proof, as ADV-2026-12-01-10 item 3 says.

**2. Departure 1: the gate before the reservation**

It keeps all of Amendment 56 item 2's rules.

- **The gate comes before the state lock on every path.**
  - `list_recoverable`: gate at line 560, state lock at line 562.
  - `discard_recoverable`: gate at line 641, then `reserve` at line 642, which takes the state lock at line 619.
  - `recover_session`: gate at line 682, `reserve` at line 683.
- **Nothing takes the gate while holding the state lock.**
  - `GATE` is taken only at lines 560, 641 and 682, at the top of the three entry points.
  - Their product callers hold no lock when they call: they run on `spawn_blocking` (`frontends/shell/src-tauri/src/commands.rs`, lines 308, 361, 383 and 410; the discard runs through `discard_and_log`, line 420).
  - While a call holds the gate, it calls only the following, none of which takes `GATE`:
    - in the listing: the state-lock block (lines 561 to 568), `walk`, `dedupe` (`hex_folders`, `verdict_of`, `candidate`, `probe` and `recover_head`, which takes a `&File`), `judge`, `read_seen` and `unreadable_store`;
    - in Recover: `reserve`, `probe`, `read_seen`, `judge`, `refusal_of` and `twin_check` (lines 739 to 748);
    - in Discard: `reserve`, `probe`, `remove_file` and `refused`.
  - `Reservation::drop` (lines 529 to 535) takes the state lock.
    - On an early return inside the gated section it runs while the gate is held, because `_reserved` is declared after `gate` and is dropped first. That is gate-then-state, the same order.
    - On the success paths it runs after `drop(gate)` (lines 666 and 703).
  - The open (`adopt_new` and `adopt_bound`, from line 729) takes the state lock (lines 968 and 1017) only after the gate is released.
  - No cycle is possible: the file locks are all `try_lock`, which never blocks.
- **The gate is never held across the open.** `drop(gate)` is at line 703, before lines 729 to 733.
- **The gate is released on every early return, error and panic.**
  - It is a local guard, so it is dropped on:
    - every early return after it is taken: lines 579, 646 to 650, 657 to 662, 687 to 691, 694, 698 and 701;
    - an unwind.
  - At line 579, `taken` is dropped before the gate.
  - A poisoned gate is recovered by `lock` (lines 58 to 60).
- **What a test or suite observes.**
  - Compared with "from the probe", no reply changes. SKP-V0 §14.3's order of checks (`protocol/skp/SKP-V0.md`, line 1593) still holds.
  - The only difference is timing: a Recover or Discard on a name this run holds or has reserved now waits for an in-flight listing before it answers `unknown`.
  - K-C45 and K-C46 build the placement into their test: their assertion messages say "before its reservation". With the gate after `reserve` they would block at the state lock in `reserve` before reaching the gate, and go red.
  - No e2e suite can see the difference: `recover.mjs` clicks only after its listing has returned.
- **Could the gate after the reservation still have a certain red without a pause hook?** No.
  - After `reserve` releases the state lock, the gated section takes no lock a test can hold. Its probes are `try_lock` (line 170), so a held file lock makes them Busy instead of blocking.
  - A test that holds `GATE` itself would have to tell "blocked at the gate" from "not scheduled yet". That needs a time bound on the red, which is a red that depends on timing. I agree with the worker.

**3. K-C44a's shape**

- **What it proves:**
  - a start's listing and an at-open-handle listing take the gate before the state lock, and so before any probe;
  - the gate is free once the listing returns.
- **What it does not catch:**
  - A gate released before the records drop: for example, `drop(gate)` (line 608) moved above `drop(taken)` (line 592), or into an arm before its file handle drops.
    - The test sees nothing between line 568 and its own join, so such a mutant stays green in K-C44a.
    - Only K-C44b would show it, and not with certainty.
  - The at-open arm that probes (lines 594 to 605) is never reached. The second call (line 1328) passes the rig's open, which `host.open_dataset` made (line 1108) and which is never a reopen. So `project` is None, the arm at line 606 returns, and nothing is probed (the test asserts the records are empty).
- **Against the ruling:** Amendment 56 item 4 fixes only that "M-K44 turns it red at each run", and that holds. The ruling's object, that probed records are held only under the gate, is proven for its first half only, as the worker's report (its section on timing) and Amendment 57 item 2 already say.

**4. The code lines**

- **`list_recoverable`:** the gate is taken once at line 560, after the version and catalog checks (lines 553 to 559, which touch no record) and before the `match` (line 571). So it covers all three arms. It is released at line 608, after `drop(taken)` (line 592) and after the at-open arm's file handle drops at the end of its arm. `entry` (lines 610 to 614) reads metadata after the gate is released, as the "every lock is released" comment says.
- **The `lock` helper** (lines 58 to 60) recovers a poisoned mutex with `into_inner`.
  - A panic inside a gated section unwinds and drops `file`, then `Reservation` (which recovers the state lock), then the gate, which poisons it.
  - Later calls take the gate normally.
  - In the product, `joined` turns the panic into `*_panicked` (commands.rs, line 291).
  - `panic` is not set to `abort` in the workspace `Cargo.toml`, so the panic unwinds.
- **`GATE`** (line 68) is a private `static`. Its only users are the three `pub` entry points, whose product callers are in commands.rs at lines 308, 361, 383 and 420.
- **`ONE_AT_A_TIME`, `SEEN_WITHIN`, `gate_is_taken` and `taken_before_the_state_lock`** (lines 1258 to 1290) are inside `#[cfg(test)] mod tests`, so they cannot be reached outside the tests.
- **Caller rule:** the diff adds no `pub` item, option or callback. The one new product code path is the gate, and it has product callers. `recover.mjs`'s `listRecoverableRows` (lines 127 to 139) is called by `readOffer`'s failure branch (line 188).
- **The shell's one line** (`frontends/shell/src/project/RecoveryOffer.tsx`, line 152) adds `!current ||` to the refused branch. The fulfilled branch already read `current` (line 150).
- **`recover.mjs`:** the only change is the failure branch at lines 187 to 191. It prints the Console's `list_recoverable` rows to stderr and then throws the same error text as before. The wait (lines 182 to 186), the count check (line 192) and the name and time checks (lines 194 and 195) are byte-identical to 2b18cdad. No assertion changed. The `JSON.stringify` in it is a harness print, not a data path.

**5. The words**

- **Script:** D:/wt-data/recov-nr3-1201/nr-01-words.mjs, 2304 bytes, sha256 1a7cd1de3573146d071664734d79dc3ff43766be3e5f1972a8e478fa1ce8cca5, printed before it ran.
  - It takes the Old and New of ADV-2026-12-01-11 items 2, 3 and 4 from the filed directive's three ```` text fences.
  - It counts each in `git show` of 2b18cdad and of d59ac680.
- **Result** (D:/wt-data/recov-nr3-1201/nr-02-words.log, exit 0, `WORDS-EQUAL`):

| Place | Old at 2b18cdad | New at 2b18cdad | Old at d59ac680 | New at d59ac680 | Lines (Old to New) |
|---|---|---|---|---|---|
| Item 2, `kernel/src/recovery.rs` header | 1 | 0 | 0 | 1 | 2 to 7 |
| Item 3, comment above `twin_check` | 1 | 0 | 0 | 1 | 2 to 2 |
| Item 4, `protocol/skp/SKP-V0.md` row | 1 | 0 | 0 | 1 | one span |

- Items 2 and 3 were matched as whole lines including their final newline.
- `protocol/skp/src/v0/error.rs` and `frontends/shell/src/admission/formatRefusal.ts` are byte-identical between 2b18cdad and d59ac680.

**6. The suites at the port (Amendment 56 item 7)**

Which suites can meet a non-empty offer:
- `lib.mjs`'s `storeForLaunch` (`frontends/shell/e2e/lib.mjs`, lines 54 to 59) gives each launch a fresh, empty store, unless the suite sets its own `spatial-*` folder as LOCALAPPDATA.
- So a start's offer can hold something only in a suite that starts again on its own store after a run that recorded steps.
- A project's offer is asked for at every reopen. `setProjectOffer` (`frontends/shell/src/App.tsx`, line 1274) mounts the keyed at-open instance (line 2338), which in the dev build runs twice.

The suites that read an offer:
1. **`recover.mjs`**, at its start offers: RUN-2 (line 204) and RUN-3 (line 233), on one kept scratch store.
2. **`second-open.mjs`**, at a project's open: B's and A's reopens of P (lines 85 and 168 to 174).
3. **`project.mjs`**, at a project's open: `e2eOpenProjectFolder`, line 422.
4. **`reopen.mjs`**, at a project's open: `hookOpen`, line 187.
5. **`admission-remediation.mjs`**, at a project's open: lines 696, 789 and 802.

Could a check pass because the race hid an offer? The race can only hide a record, so only a check that would fail when an offer is shown could pass that way.
- **`recover.mjs`:**
  - Its offer checks require presence. The wait at lines 182 to 186 and the name and time checks (lines 194 and 195) can only fail under the race, as RUN-2 did at 2b18cdad.
  - The one check that a hidden offer could have passed is "expected one offered entry" (line 192): hiding a second record would leave one. It cannot happen here, because at RUN-2's and RUN-3's starts the store holds one record (RUN-1's, which RUN-2 continued; line 222 counts its three steps).
  - The "entry left the list" checks (lines 212 and 235) read local state after the click, not a new listing.
- **The four at-open suites:** none of their checks reads the offer. Searching them found no `.recovery-*` selector and no generic selector over the layers region where the offer renders. So no check of theirs could have passed because the race hid an offer.
  - In `second-open`, A records no step before its save or its kill, so P has no record to offer at all (records are created only by `record_step`, `kernel/src/session_history.rs`, line 328).
- **Checks named: none could have passed because of the race.** `recover.mjs`'s line 192 is named as the only check of that kind, and it is not reachable on its store.

**7. The posture (ADV-2026-11-29-06)**

- **(a) What docs/09 covers: changes nothing.**
  - The diff adds no capability grant, socket, predicate parsing, telemetry or credential handling. It adds no new file read or removal: the same records are read and removed, under the same locks, only now one call at a time inside the process.
  - The discard's log line is unchanged.
  - The shell line drops the `recover-list-refused` line only for an offer that has already been unmounted. In the dev build that is strict mode's first effect; in the shipped build it is an at-open offer replaced before its reply.
  - What would refute this: a reading that docs/09's "every action … is attributable and logged" (line 5, verbatim) covers an automatic list call whose component is gone. I read it as not covering that.
- **(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.**
  - The diff touches nothing under `protocol/data-plane`, `frontends/shell/src-tauri/**`, or any ticket or origin code.
  - The SKP-V0 edit is one table row's words.
  - What would refute this: any change to a ticket, an origin or the data-plane session. There is none in the six files.
- **(c) What the page may call: changes nothing.**
  - No file under `frontends/shell/src-tauri/` is in the diff, so no command and nothing under `capabilities/` changed.
  - The page calls the same `listRecoverable` as before.
  - What would refute this: a new or changed `#[tauri::command]`, a capability file, or a new `invoke` in the page. None is in the diff.

**8. Findings**

- **F1 (Documentation; must-fix before the merge; does not stop the port).** K-C44a's doc comment (`kernel/src/recovery.rs`, lines 1291 to 1296) claims more than the code and the test show:
  - Its words, verbatim, "it holds the gate until it returns", are untrue: the gate is dropped at line 608, before `entry` (lines 610 to 614).
  - It states "The records a listing probes are held only under the gate" as what the test shows, and the test shows only the first half (answer 3).
  - Its words, verbatim, "Both arms are asked", are untrue for the at-open arm that probes (answer 3).
  - These are the worker's words, not the human's. The worker applies the words below with no re-gate, and the PR body lists them.
  - Replacement:
    ```
    /// **K-C44a** (Amendment 56 item 4). A listing takes the gate before it takes the state lock,
    /// which it takes before it probes any record, and the gate is free once the listing has returned.
    /// The test holds the state lock, so that the listing stops there, and finds the gate taken by the
    /// listing at that point; then, once the listing has returned, finds it free. It asks a start's
    /// listing, which walks and dedupes, and a listing with an open that is not a reopen, which probes
    /// nothing. It does not show that the gate is released only after the probed records are dropped.
    ```
  - Each clause checked against the code:
    - gate before state lock: lines 560 and 562;
    - state lock before any probe: lines 562 to 568, before 577 and 598;
    - free after return: line 608, asserted at lines 1323 and 1334;
    - the test stops the listing at the state lock: lines 1273 to 1290;
    - an open that is not a reopen probes nothing: line 1108, line 606, and the empty-records assertion;
    - the last sentence: nothing is observed between lines 568 and 608.
- **F2 (Documentation; must-fix; does not stop the port).** `SEEN_WITHIN`'s doc (lines 1260 and 1261) says, verbatim, "it runs out only when the call never takes the gate". It also runs out when the call's thread does not reach the gate within 10 s. These are the worker's words.
  - Replacement:
    ```
    /// How long a test waits to see its call take the gate. In the build under test the call takes it
    /// as soon as its thread runs, so the wait ends then; it runs out when the call does not take the
    /// gate, or when the call's thread does not reach the gate within this bound.
    ```
  - Clause check: the loop at lines 1280 to 1285 ends on `seen` or at the deadline, whichever comes first.
- **F3 (Documentation; must-fix; does not stop the port).** `ONE_AT_A_TIME`'s doc (lines 1256 and 1257) does not state the condition the three reds' certainty and the gate-free checks rest on: no other test in the lib binary takes `GATE`. That holds at d59ac680. A future unit test that calls an entry point without taking `ONE_AT_A_TIME` would make the reds uncertain and lines 1323, 1334, 1367 and 1390 flaky. These are the worker's words.
  - Replacement:
    ```
    /// The tests below look at the process's gate, so they run one at a time: a test that finds the
    /// gate taken must find it taken by its own call. No other test in this crate's unit tests calls
    /// `list_recoverable`, `recover_session` or `discard_recoverable`; one that does must take this
    /// lock too, or these tests' reds and their checks that the gate is free stop being certain.
    ```
  - Clause check: under `kernel/src`, the only calls of the three entry points are at lines 1307, 1354 and 1382.
- **F4 (Evidence; does not stop the port, since no suite at the port depends on it; due before the gates' run parts).**
  - The K-C44a row's claim (Amendment 56 item 4: that probed records are held only under the gate) is proven only for "taken before the first probe and free at return". A mutant that releases the gate before `drop(taken)` stays green in K-C44a (answer 3).
  - Amendment 57 item 2 already puts this to the advisor. Either the row's claim is reduced to what K-C44a proves, or the advisor accepts the gap with K-C44b as the behaviour beside it.
  - No certain red is available without a pause hook: after line 568 the listing takes no lock a test can hold.
- **F5 (Documentation, the advisor's ruled words, not the human's; does not stop the port; for the twin-check node).**
  - The header sentence "So a lock that a probe meets is another run's" (`kernel/src/recovery.rs`, line 16, verbatim) names one exception, the candidate check. There is a second case:
    - the listing reads this run's names under the state lock (lines 561 to 568) and then releases it;
    - `record_step` creates a new record under the state lock and locks its history (`kernel/src/session_history.rs`, lines 315 and 328, and lines 513 to 525);
    - if that new record lands in between, the walk (line 386) or the at-open arm (line 598) meets this run's own lock and skips it.
  - The outcome is right (a live record is not offered). Only the word "another run's" is wrong for this case.
  - It needs a step's record creation to land between two lines of one listing, which is timing inside one request round trip, not ordinary use. Under the wording-blocks rule it does not block. It should be recorded in the header's source comment, and the twin-check node (Amendment 57 item 3) should carry it, since that node already reopens these words. I give no replacement here, because the words are the advisor's under ADV-2026-12-01-11 item 2.

REPORT PATH: state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-recover-correction-at-d59ac680-reviewer-narrow-read.md
