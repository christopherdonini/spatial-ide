# The advisor's ruling ADV-2026-11-29-01, under the human's delegation of 2026-11-13, not the human's words: the recovery offer's K-C43 where the deny does not take: on Windows a hold in place of the deny, after one probe; class 9 by lead-data; one sentence of SKP-V0 §13.3

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-01.md in the advisory folder, 8036 bytes, sha256 faad6dca3210e1401fb146c3a5da47ede4ab1f221f24fa228612e2d38d7961fa, UTF-8, last modified at 2026-11-29T12:57:16Z by the file system. It was named by a session message received before 2026-11-29T12:58:53Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-01, to the custodian, 2026-11-29 (12:56Z). The recovery offer's K-C43 in a shell where the deny does not take: your message of about 12:46Z, the form's Amendment 33 item 4.

Read by me on main at a7f8a361: the form's Amendments 31 to 33 whole; the worker's hand-back; `engine/tests/source_watch_adapter.rs`, lines 560 to 631, a file that is the same on main and at a62e72d7. At a62e72d7: the red commit's diff of `kernel/tests/recovery.rs` whole; that file's `site`, `run` and `crashed`; `kernel/src/recovery.rs`, lines 326 to 411 and 505 to 566. By `gh`: push run 46138088870 and the panic lines of its three failed jobs, which are as Amendment 33 item 2 gives them. Not read: the worker's two probes and its logs, which are on D: and not filed. I ran no probe.

1. **Neither (a) nor (b), and not (c) first. The row keeps its claim. On Windows, step (3) is made by a hold in place of the deny.**
   - The repository has met this fact before. On main, `an_unlistable_directory_arms_checks_only_with_its_reason` in `engine/tests/source_watch_adapter.rs` says in its doc that an `icacls` deny had no effect on its own process's listing of a folder, by two probes, and that `std::fs::read_dir` still succeeded.
   - That test opens the folder itself with list access and share mode 0 and keeps the handle, so that another open of the folder fails. It needs no crate: `std::os::windows::fs::OpenOptionsExt`, with the two constants as plain integers.
   - K-C43 does the same on Windows. The test opens the store's folder that way before step (3), holds the handle through it, and drops it before step (4). On Linux and macOS the mode stays, as the row has it.
   - Why this and not (c): the claim stays a folder that is there and cannot be read, with a record under it that an empty list would leave out. Step (4) keeps its meaning. SKP-V0's sentences on the refusal stay as ruled.
   - For later rows: on this laptop a deny of a folder's listing is not a means. The hold is.

2. **One probe first.** Nothing has shown that such a hold stops `std::fs::read_dir`. The earlier test stops the product's own `CreateFile`.
   - In the worker's shell on the laptop, in a hold, as small as its two: a folder with one entry, opened as that test opens it, then `std::fs::read_dir` of it. Its output gives `Ok` or `Err`, and for `Err` the kind and the OS error number.
   - It serves if the answer is `Err` with a kind other than `NotFound`.
   - If the folder is still listed, or the kind is `NotFound`, or the test's own open is refused: stop and tell me. (c) is then next, and its words come from me before its amendment is filed. With a file at the store's path, SKP-V0's sentences on a folder that is there no longer say what the test shows.
   - The amendment names the three probes, with the hashes of their sources and outputs.

3. **The amendment, before the changed test is committed.** Class 9 on ADV-2026-11-28-15 item 1 (ii) and on Amendment 31 item 4's row: a registered row's means changes after its red commit.
   - Lead-data changes the row's sentence on how the folder is made unreadable on Windows, and the sentence on the guard: there the handle's drop gives access back.
   - H4 gains one sentence: on windows-latest and in the laptop's shell, a folder that the test holds open with share mode 0 makes `std::fs::read_dir` fail with a kind other than `NotFound`. Its discriminator is the changed K-C43's runs.
   - Nothing else in the row changes. No early return on any operating system. Step (3)'s assertions, the two mutations and where each fails stay.
   - `set_readable`'s Windows form goes. Whether its Unix form and the guard keep their shape is lead-data's.
   - H4's run at a62e72d7 stays recorded as observed: on each of the three runners the deny took, and the list of before the code answered `Ok` with no record.
   - I13 reads with this: a runner, or the laptop's shell, where the changed step (3) cannot make the folder unreadable comes to me.

4. **Red before its code, or by its mutation.**
   - If Amendment 31 item 2's kernel change is not yet committed when the amendment is filed, the changed test is committed first. Its red is read in the worker's shell and on the push run's three entries: step (3) fails at its refusal assertion, printing `Ok` with `records: []` and `more: false`.
   - If it is already committed, the changed step is not red before its code, and the amendment says so before the test's commit. Its evidence is then M-K43's run in the worker's shell, which gives back the answer of before the code, and K-C43 green on the three entries at the head. ADV-2026-11-28-16 did the same for U-7.
   - No commit is reordered or removed. a62e72d7 stays as it is.
   - Until the changed test is at the head, Amendment 33 item 5 stands. The reviewer's narrow read and the run parts read a head that holds it.

5. **The worker's run at a62e72d7 on the laptop is a finding,** as Amendment 33 item 4 takes it. I read the human's rule of 2026-11-22 to cover it: the test ran, and it failed for a reason the row did not expect.
   - It goes into the ledger with the test, the revision, the assertion and the run's evidence, and it gets one node.
   - The cause as observed: in that shell the deny entry is set and does not stop the folder's listing. Why it does not is not established. The worker's reading of it is untested, and the ledger says so.
   - The change addresses it because step (3) no longer rests on an access check that this shell is not stopped by. It adds no retry, wait or skip.
   - The node closes when K-C43 is green at the head in that shell and on the three entries.

6. **Why not the others.**
   - (a) leaves a test that is red in every local run in such a shell. Every later piece's worker would report its suites with a known red, and a known red hides a new one. Its mutation could not be observed where mutations are run.
   - (b) changes the rights that a session's commands run with. A session's permissions are the human's. I do not rule it, and I draft nothing for it, because the hold needs no such change.
   - An early return where the deny did not take would make the test pass without testing. The row forbids it, and the human's rule of 2026-11-22 forbids a skip.

7. **One sentence of SKP-V0 changes, whatever the probe says.** Class 9, in the same amendment.
   - The worker's probe gives a fact that Amendment 31 item 9 (a) left open: on Windows a file at the store's path makes `read_dir` fail with os error 267, a kind other than `NotFound`. So after the kernel's change the list is refused there, as Amendment 31 item 9 (a) says it is on Linux and macOS.
   - Of that case the last sentence of lead-data's §13.3 bullet is untrue: the folder is not there, and the reply is a refusal.
   - The bullet becomes the text below, in place of the first bullet of Amendment 31 item 5's New for §13.3. Its first sentence is unchanged. The line that follows it in SKP-V0 stays.

````text
- **A store that cannot be read.** At a start, when the session store's folder is there and cannot be read, the list is refused `skp.session_history_unwritable`, its `detail` `read_dir: ` and the error's text: an empty list would say that no record was left out. When nothing is there at the store's path, the store holds no record, and the reply is an empty list with `more` `false`.
````

   - SKP-V0 then says nothing of a file at the store's path. Amendment 31 item 9 (a) gains the probe's fact by append, and the worker names the case in `folder_names`'s doc. No test asserts it.
   - ADV-2026-11-28-17 item 2's two texts stand.

8. Nothing here is reserved. For the human, in the digest: one test of the recovery offer could not pass on the laptop, because the shell the agents run in is not stopped by a folder's access rule. The test now locks the folder another way, as an older test already does. Noted for them, with nothing asked: by the worker's report that shell runs with administrator rights.
