# b2-piece-1c-step-3-recovery-offer: the worker-high's report of the second pass (way 1), at ea908c70, not pushed (Amendment 58)

*Filed by the custodian from the worker-high's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The worker-high (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T13:36:55Z, and its report was received before 2026-12-01T14:03:02Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T13:36:43Z to 2026-12-01T14:01:42Z, 117 on claude-sonnet-5-5; its calls: Bash 56, Edit 20, Grep 16, Read 36, SubagentHandback 1, Write 10; 28 of its calls name the main checkout only as the shell's starting folder. 19867 bytes, sha256 0e09e20ec82dc4da8f75e00c394a01290e5032655a2ace1b4d1518ca60bd2af4. Its words are the worker-high's.*

*The custodian's check, by git in the worker's checkout: its head is ea908c70c7625aede6bd409ee1b32f6df3b8b355, whose parent is e6dc162889febf882200badf46f1a42f132c1df0, whose parent is d59ac680200dafb23ac1cfdb1288831163ea31a7; the porcelain is empty; the numstat from d59ac680 gives recovery.rs 29 and 21, tests/recovery.rs 89 and 0, SKP-V0.md 1 and 1. Origin's branch was still at d59ac680.*

---

STOP: before the push. The kernel product group is past its ceiling by §2.11's own count: 1,605 against 1,460 at HEAD. It was already 1,597 at d59ac680, before this pass, and this pass adds 8. Two commits are on the branch locally and the push has NOT been made. Everything else is done and green.

HEAD is ea908c70c7625aede6bd409ee1b32f6df3b8b355 on cut/b2-piece-1c-step-3-recovery-offer, and `git status --porcelain` prints nothing. The push is one command, which I did not run: `git -C D:/wt/recov push origin cut/b2-piece-1c-step-3-recovery-offer`.

**Commits**
- e6dc162889febf882200badf46f1a42f132c1df0 is the red commit. Subject: `test: the recovery offer: a project's record this run holds is read as no twin, red at d59ac680 (K-C47, K-C48; Amendment 58)`.
- ea908c70c7625aede6bd409ee1b32f6df3b8b355 is the green commit. Subject: `fix: the recovery offer: a project's record this run holds is no twin at a start's dedupe or Recover's twin check (way 1; Amendment 58; ADV-2026-12-01-15)`.
- Both carry `-s` and the Co-Authored-By line. I typed no Signed-off-by line and no email.

**Checks before (WHERE)**
- HEAD was d59ac680200dafb23ac1cfdb1288831163ea31a7 and porcelain was empty.
- The sizes and sha256 values of recovery.rs, tests/recovery.rs and SKP-V0.md all matched the brief.
- `where clang-cl` printed C:\Program Files\LLVM\bin\clang-cl.exe.
- I read worker.md from D:/wt/read-1201h, because the brief forbids the main checkout.

**Counts against §2.11's ceilings**
- I ran the counting command over `97e2156d...H`, which is the base Amendment 32 item 6 and Amendment 34 item 5 use. It reproduces the recorded 1,442, 1,319 and 325 at 66c94986, so I trust it.
- Kernel product (recovery.rs, session_history.rs, lib.rs), added plus removed:

  | Commit | Lines | Ceiling |
  |---|---|---|
  | 2b18cdad | 1,440 | 1,460 (Amendment 32 item 5) |
  | d59ac680 | 1,597 | 1,460 |
  | HEAD | 1,605 | 1,460 |

- Kernel tests: 1,325 at 2b18cdad, 1,365 at d59ac680, 1,454 at HEAD, against 1,510. Not passed.
- Protocol: 325 at all three, against 330. Not passed.
- The numstat from d59ac680 to HEAD shows the three files only:

  | File | Added | Removed |
  |---|---|---|
  | kernel/src/recovery.rs | 29 | 21 |
  | kernel/tests/recovery.rs | 89 | 0 |
  | protocol/skp/SKP-V0.md | 1 | 1 |

- The product group was therefore already past 1,460 at the pushed d59ac680, by +157 from the earlier correction. This pass adds 8 to it, 12 of its 29 added lines being the ruled and read comments. I found no later amendment that re-declares the product figure; my grep of the form for "kernel product" figures above 1,460 found none. That is class 8 for the custodian and advisor, and I stopped on it as the brief's check 2 says.

**The diff, d59ac680 to HEAD (licence header left out; the diff holds no header line)**

```
--- kernel/src/recovery.rs
@@ header (lines 13-22 of the file)
-//!   refuse such a record as unknown. So a lock that a probe meets is another run's, with one
-//!   exception: the candidate check, in a start's dedupe and in Recover's twin check, does not
-//!   look at this run's names. It reads a candidate that this run holds, a project's record with
-//!   the same `locations.json`, as locked. Listing removes nothing.
+//!   refuse such a record as unknown. The candidate check, in a start's dedupe and in Recover's
+//!   twin check, reads this run's names after the `<hex>` names and takes a project's record this
+//!   run holds for no twin, without probing it. A twin that this run holds, which a crash or a
+//!   failed removal inside a save's move can leave, is then not seen. Listing removes nothing.
@@ dedupe
 /// The dedupe, once per start, after the walk and while the walk's locks are held: the verdict on
-/// each taken record, in the walk's order. It reads the folder names itself.
-fn dedupe(root: &Path, taken: &[Taken]) -> Vec<Verdict> {
-    let Some(folders) = hex_folders(root) else {
+/// each taken record, in the walk's order. It reads the folder names itself, and then this run's
+/// names under a brief state lock: a `<hex>` folder this run holds is no candidate.
+fn dedupe(root: &Path, taken: &[Taken], state: &Mutex<State>) -> Vec<Verdict> {
+    let Some(mut folders) = hex_folders(root) else {
         return vec![Verdict::Withheld; taken.len()];
     };
+    let held = held_names(&lock(state));
+    folders.retain(|(name, _)| !held.contains(name));
@@ list_recoverable
-                let verdicts = dedupe(&self.root, &taken);
+                let verdicts = dedupe(&self.root, &taken, &self.state);
@@ twin_check
-    /// `unknown`; a candidate whose lock is held, by another run or by this one, is `locked`; any
-    /// other withheld case, or a dedupe that could not be completed, is `unknown`.
+    /// `unknown`; a project's record this run holds is no candidate; a candidate whose lock is held
+    /// is `locked`; any other withheld case, or a dedupe that could not be completed, is `unknown`.
     fn twin_check(...)
-        let folders = hex_folders(&self.root).ok_or_else(|| unknown(record))?;
+        let mut folders = hex_folders(&self.root).ok_or_else(|| unknown(record))?;
+        let held = held_names(&lock(&self.state));
+        folders.retain(|(name, _)| !held.contains(name));
@@ K-C27 (in tests)
-        let verdicts = dedupe(&root, &walked.taken);
+        let verdicts = dedupe(&root, &walked.taken, &r.recorder.state);
@@ ONE_AT_A_TIME (F3)
 /// The tests below look at the process's gate, so they run one at a time: a test that finds the
-/// gate taken must find it taken by its own call.
+/// gate taken must find it taken by its own call. No other test in this crate's unit tests calls
+/// `list_recoverable`, `recover_session` or `discard_recoverable`; one that does must take this
+/// lock too, or these tests' reds and their checks that the gate is free stop being certain.
@@ SEEN_WITHIN (F2)
-/// How long a test waits to see its call take the gate. A call that takes it does so at once, so
-/// the wait ends at once; it runs out only when the call never takes the gate.
+/// How long a test waits to see its call take the gate. In the build under test the call takes it
+/// as soon as its thread runs, so the wait ends then; it runs out when the call does not take the
+/// gate, or when the call's thread does not reach the gate within this bound.
@@ K-C44a (F1)
-/// **K-C44a** (Amendment 56 item 4). The records a listing probes are held only under the gate: a
-/// listing takes the gate before it takes the state lock, which it takes before it probes any
-/// record, and it holds the gate until it returns. The test holds the state lock, so that the
-/// listing stops there, and finds the gate taken by the listing at that point; then, once the
-/// listing has returned, finds it free. Both arms are asked: a start's, which walks and
-/// dedupes, and a project's open's.
+/// **K-C44a** (Amendment 56 item 4). A listing takes the gate before it takes the state lock,
+/// which it takes before it probes any record, and the gate is free once the listing has returned.
+/// The test holds the state lock, so that the listing stops there, and finds the gate taken by the
+/// listing at that point; then, once the listing has returned, finds it free. It asks a start's
+/// listing, which walks and dedupes, and a listing with an open that is not a reopen, which probes
+/// nothing. It does not show that the gate is released only after the probed records are dropped.

--- kernel/tests/recovery.rs   (+89, appended at the end of the file)
  helper a_project_and_a_record_left_by_its_reopen(s: &Site) -> (String, String)
    R0 = saved(s, 0, 0); R1 = run(s), reopened(&s.folder), step(&handle, 0.4), drop((handle, r1));
    asserts root empty after R0, and exactly one `unsaved-` record after R1
  helper this_run_reopens_steps_and_saves(r2: &Run, s: &Site, hex: &str)
    reopened, step(0.6), save(&handle, &s.folder); asserts the identity is spatial://project/{hex}
    and that the root holds a folder named hex
  K-C47 recover_of_a_start_entry_is_accepted_when_this_run_holds_the_projects_record
    R2 lists its start (asserts [Y], more false); this_run_reopens_steps_and_saves;
    answer = r2.recover(&y, None).map(|_| ()).map_err(|e| e.code); assert_eq!(answer, Ok(()), ...)
  K-C48 a_second_start_list_offers_the_record_when_this_run_holds_the_projects_record
    the same first list and moves; again = r2.list(None);
    assert_eq!((listed(&again), again.more), (vec![y.as_str()], false), ...)

--- protocol/skp/SKP-V0.md (the one span of item 7)
-| `skp.recoverable_record_locked` | `record` | another run holds the record's history; or, at the twin check, a live run (this one included) holds the history of a project's record whose `locations.json` is the same |
+| `skp.recoverable_record_locked` | `record` | another run holds the record's history; or, at the twin check, another run holds the history of a project's record whose `locations.json` is the same |
```

The tests-file hunk above is a summary of the 89 added lines. Their full text is in `git diff d59ac680200dafb23ac1cfdb1288831163ea31a7 HEAD -- kernel/tests/recovery.rs`. All other hunks are byte for byte.

**The red commit**
- Log: D:/wt-data/recov/pass2-1201/p-03-red-recovery.log, run in a hold, `cargo test -p spatial-kernel --test recovery`, exit 101.
- Result line: `test result: FAILED. 28 passed; 2 failed`. Both failures are by assertion, and the shape gave both reds at d59ac680, so nothing was rerun.
- K-C47 failed at `kernel\tests\recovery.rs:1102:5`:
  - `assertion `left == right` failed: Recover of the start's entry is accepted: the project's record this run holds is no twin`
  - `  left: Err("skp.recoverable_record_locked")`
  - `  right: Ok(())`
- K-C48 failed at `kernel\tests\recovery.rs:1126:5`:
  - `assertion `left == right` failed: a second start's list offers it: the project's record this run holds is no twin`
  - `  left: ([], true)`
  - `  right: (["unsaved-63f45437c22441a04388b4ad2d7365ca"], false)`
- Every other test in that binary passed, as before. That is the 28 others, K-C44b among them.
- Neither red depends on timing:
  - K-C47: R1's record is complete and unlocked before R2 starts. R2's own `<P>` history is locked by R2's own handle for the whole call, and the candidate's `try_lock` meets that lock on one thread, in order.
  - K-C48: the same state, and the second list is one sequential call. No thread, sleep or bound is in either test.

**The green run**
- Command: `cargo test -p spatial-kernel`, in a hold, log D:/wt-data/recov/pass2-1201/p-08-green-crate.log, exit 0.
- There are 68 `test result:` lines, all `ok`. Summed: 576 passed, 0 failed, 49 ignored.
- The lib line: `test result: ok. 201 passed; 0 failed; 1 ignored; 0 measured; 0 filtered out; finished in 10.96s`.
- The recovery integration binary: `test result: ok. 30 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 3.23s`.
- K-C47, K-C48, K-C44a, K-C45, K-C46 and K-C27 are green. K-C44b is also green: `two_listings_of_one_run_released_together_each_offer_the_record ... ok`.
- K-C27's call changed its text only: `dedupe(&root, &walked.taken, &r.recorder.state)`. Its assertion `assert_eq!(verdicts, [Verdict::Locked])` is untouched.

**The mutations**
- Both used D:/wt-data/recov/pass2-1201/p-09-mut.mjs (2010 bytes, sha256 cd42e60cd3555ab64979be6505239f54d252f6c1b56663f46aac6b7a8d53c41b). It takes the tag as an argument, so one script serves both. Its checks:
  - the committed blob's sha256 against the file's;
  - the Old count is 1;
  - the saved copy does not already exist.
- Its restore script is p-10-restore.mjs (891 bytes, sha256 5eafc5b0589e8b5dd2d594af45aa1143d7da63e8f7a1e2f51ba650449154372b). I printed both sizes and hashes before running them.
- Each mutant changes `!held.contains(name)` to `!held.contains(name) || true` in the `retain`, so this run's names are not removed. The committed recovery.rs sha256 is 4db0321e10fe8745aad0bc4d368d7710093addb1c6958da1bd681138df321f48.
- **M-K47** (twin_check):
  - Mutant sha256 cc61d293e65d9d9e90154fe6bb141c151ee3f750d9bb0ebf86caaadd3b253b60.
  - Log p-14-mk47-recovery.log, exit 101, `29 passed; 1 failed`. Only K-C47 is red, at tests/recovery.rs:1102:5, `left: Err("skp.recoverable_record_locked")`, `right: Ok(())`.
  - Restore (p-15): saved, restored and committed sha256 are all 4db0321e…f48, RESTORE-OK. Porcelain printed nothing.
- **M-K48** (dedupe):
  - Mutant sha256 99063fc3b1534e0e170e80d5522644ddbb128d9ff83dd623f11735b3ff1c3e81.
  - Log p-17-mk48-recovery.log, exit 101, `29 passed; 1 failed`. Only K-C48 is red, at tests/recovery.rs:1126:5, `left: ([], true)`, `right: (["unsaved-e1e522391bb63998a201213026f6119d"], false)`.
  - Restore (p-18): the same sha256 check, RESTORE-OK. Porcelain printed nothing.
- Each mutant ran once, and neither proof stayed green.

**The words**
- All edits were applied by p-05-words.mjs (4568 bytes, sha256 044c62694f6f73e58ed26a188285d22a4e14709cf1ec970d22202a537de06f86), log p-06-words.log. It reads each Old and New from the filed fences and refuses to write unless every Old count is 1. After the edit each New counts 1 and each Old counts 0.

| Place | Old count before | Old bytes / sha256 | New bytes / sha256 |
|---|---|---|---|
| header (item 7) | 1 | 358 / 4687d250…69cb | 388 / c2395610…9605 |
| twin_check comment (item 7) | 1 | 183 / 8bfe8409…890a | 202 / 6a21883e…2769 |
| SKP-V0 row (item 7) | 1 | 71 / 600f5b74…ea67 | 52 / 4a9579d6…bcf (full hashes in p-06-words.log) |
| F1, K-C44a doc | 1 | 534 | 615 |
| F2, SEEN_WITHIN doc | 1 | 186 | 289 |
| F3, ONE_AT_A_TIME doc | 1 | 156 | 402 |

- Clauses checked against the code:
  - **Header.**
    - "reads this run's names after the `<hex>` names": `held_names` is read after `hex_folders`, in `dedupe` and in `twin_check`.
    - "takes … for no twin, without probing it": the `retain` removes the held folders before `verdict_of`, so `candidate` and `probe` are never reached for them.
    - "A twin that this run holds, which a crash or a failed removal inside a save's move can leave": `adopt_project` has removals ignored at session_history.rs lines 385 to 387. I did not trace the crash case beyond the architect's cite.
    - "Listing removes nothing": no `remove_*` call is reachable from `list_recoverable`.
  - **twin_check comment.**
    - "a project's record this run holds is no candidate": the `retain`.
    - "a candidate whose lock is held is `locked`": `Probe::Busy` gives `Verdict::Locked`, and `twin_check` maps it to `recoverable_record_locked`.
    - "any other withheld case, or a dedupe that could not be completed, is `unknown`": `Withheld` and `hex_folders` returning None both map to `unknown`.
  - **SKP row.** Under way 1 only a lock another run holds can reach `Busy` at the twin check. The reservation names and the gate, taken before the reservation, are this run's own.
  - **F1.**
    - Gate then state lock, then probes: `lock(&GATE)`, then `lock(&self.state)`, then the probes.
    - Gate free at return: `drop(gate)` before `entry`, asserted by K-C44a.
    - "an open that is not a reopen probes nothing": the rig's open comes from `host.open_dataset`, so `reopened_as` is None and the `(Some(_), None)` arm is empty.
  - **F2.** The loop in `taken_before_the_state_lock` ends at `seen` or at the deadline.
  - **F3.** Under `kernel/src`, the only calls of the three entry points are the three gate proofs (K-C44a, K-C45, K-C46), each of which takes `ONE_AT_A_TIME`. Its last sentence is the line ADV-2026-12-01-15 item 3 asks for.
- All clauses of item 7's three places are met. I left no Old standing, and nothing goes to the advisor for these three places.
- **SKP-V0's lines on a start and on the order of checks.** I committed nothing there. The drafts below go to the advisor. Each Old below counted 1 in the file at HEAD, by p-11-skp-words.mjs.
  1. §13.3, "A start" (line 1555).
     - Old, byte-copied: `An `unsaved-` record whose project's `<hex>` folder holds the same `locations.json` and the same first step is that project's record that a save moved, and is not listed: it is offered at the project's open.`
     - Why it is untrue: for a `<hex>` folder this run holds, the dedupe no longer looks, so the record is listed.
     - New (draft): the Old, then ` A `<hex>` folder this run holds is no candidate and is not looked at, so a record whose twin this run holds is listed.`
     - Check: `dedupe`'s `retain` removes held names, the verdict is `Offer`, and the record is judged and listed. The next sentence ("When that check cannot be made, the record is withheld and `more` is `true`.") stays true, because a candidate another run holds still gives `Locked` and sets `more`.
  2. §14.3, the order of checks (line 1593), step (3).
     - Old, byte-copied: ``(a twin: `…_unknown`; a twin a live run holds, `…_locked`)``. The ellipsis is U+2026.
     - Why it is untrue: "a live run" includes this run.
     - New (draft): ``(a twin: `…_unknown`; a twin another run holds, `…_locked`; a project's record this run holds is no twin)``.
     - Check: `twin_check` removes held names, so Recover is `Offer`. Only a `Busy` from another run gives `locked`.
  - Row 1608 (`…_unknown`: "or it is a twin of a project's record") and §15.3 stay true and I propose no change there.

**Pre-gate self-check**
- Cross-module code: nothing crosses a module boundary. `held_names`, `lock` and `State` are in the same module and crate.
- Completion claims: each rests on a named test or log.
- Messages: no user-facing message changed.
- Reaching the assertion: K-C47 and K-C48 each reach their final assertion (not only setup) and fail there by value under their mutations.
- Caller rule: no `pub` item, option, callback or code path was added. `dedupe` is private and its one product caller is `list_recoverable`.
- Model observed: Sonnet 5.5, no override. I received and produced no context handoff.

**Departures from the brief and stops**
1. **The push was not made**, for the product-group ceiling above. The two commits stay local in D:/wt/recov.
2. I read worker.md from D:/wt/read-1201h (the main checkout was out of bounds).
3. I issued one foreground `sleep 1` while waiting for the first run. It ran for one second and did nothing else.
4. The mutation script is parameterized, with one apply script and one restore script for both mutations, where the brief says "a node script" per mutation.
5. Before the red run I did one `cargo fmt --check` and fixed two wrapping hunks of my own new test lines. That was before the red run and not a rerun of a red test.
6. The Edit tool refused once ("not read") and succeeded after a re-read. Nothing was written in between.
7. The red commit's `--test recovery` run is the only run of the red tests at d59ac680. No test was started again to make it red.

**Checks, with exit codes**
- `cargo fmt -p spatial-kernel -- --check`: 0 (p-19-fmt-final.log).
- `git diff --numstat d59ac680200dafb23ac1cfdb1288831163ea31a7 HEAD`: shows the three files only, exit 0.
- `node scripts/plan/verify-cites.mjs` from D:/wt/recov: 0, "PASS — every rooted (in-tree) path:line reference across 4328 file(s) resolves". It also lists 325 loose references as advisory only, none in files this pass changed.

**df -m (C: and D: available, MB)**

| When | C: | D: |
|---|---|---|
| Before the red hold | 41030 | 69442 |
| After the red hold | 41015 | 68125 |
| After the green hold | 41015 | 68125 |
| Before and after the M-K47 hold | 41014 | 68125 |
| Before and after the M-K48 hold | 41014 | 68136 / 68136 |

C: never fell under 40960. D: never fell under 30720.

**Files**
- D:/wt/recov/kernel/src/recovery.rs
- D:/wt/recov/kernel/tests/recovery.rs
- D:/wt/recov/protocol/skp/SKP-V0.md
- Logs and scripts: D:/wt-data/recov/pass2-1201/p-01 to p-20.
