VERDICT: PASS WITH NOTES - a bundle goes to the place that was read, final head 1fe01f77b, narrow read, reviewer: the ruled words entered as ruled yes; the added clause true yes; the new line seen red under O2 yes; test 11 seen red yes; blocking findings 0, of them wording alone 0; posture (a) unchanged (b) unchanged (c) unchanged
Reviewed: cut/a-bundle-goes-to-the-place-that-was-read @ 1fe01f77bf70d2154c81732146f3297892984f84

**1. The two commits hold what the ruling says and nothing else: yes.**
- My own script took the pairs from both gate reports and the ruling, applied them to the files at 2f83d553e, and compared whole files.
- 6fac07b1e changes four files: KNOWN-LIMITATIONS.md, the shell's publish.rs, kernel/README.md and kernel/tests/permission_boundary.rs. Each equals my result to the last byte.
- Each pair is as in its report, except L1, which carries the ruled clause. The ruling's own pair on the form's table is in too.
- In the two Rust files of that commit only comment lines change. No line of code changed.
- b70fd640e changes one file by one added line, the assert on "folder was moved". It also equals my result.

**2. The added clause is true of the code: yes, by reading. It was not run.**
- After `Staging::lies_in`, every step goes by name, and nothing looks again at where the folder lies. If a copy holding the work folder stands at that name, the steps and the rename can succeed there.
- At the gate I ran row 15 with a link, and with another real folder that did not hold the work folder. Each publish failed and left no bundle.
- The clause agrees with row 15 of the form's table ("open if the new folder is a copy").
- "Unless" promises no success. The sentences after it warn that a success does not show a whole bundle.
- The exception is narrower than the code; see finding 1.

**3. Limitation 135 and its comment, read whole: no sentence contradicts another.**
- "Before that" and "while the tool writes" divide the time cleanly.
- The comment says no more was run than was run. It lists the app's window and the drive letter as not run, and names rows 15, 17 and 18 as open.
- Only finding 1 touches what the item says.

**4. Main taken in: clean.**
- Main changed 78 files and the piece 12. KNOWN-LIMITATIONS.md is the only file in both.
- Every other file in the merge equals the side that changed it, and nothing beyond both sides changed.
- KNOWN-LIMITATIONS.md: two lines from main (item 133), two from the piece (item 135), no other difference.
- Main brought no product code. Its new section in docs/09 and item 133 concern the session log. Neither makes a sentence of the piece untrue, and the piece makes neither untrue.

**5. Both tests were seen green, then red, in one hold.** The hold stood from 00:27:18Z to 00:45:21Z on 2027-01-02. The script ended 0, and the floor held at every reading.

New line, in `a_folder_replaced_by_a_link_while_the_approval_waits_is_refused_and_leaves_nothing`:
- Unchanged code: 1 passed.
- O2, in kernel/src/publish/mod.rs:
  - `-            let parent = self.destination.parent().unwrap_or(&self.destination);`
  - `+            let parent = &self.destination;`
- Result: 1 failed, exit 101. The failing assert is the new line itself, `assert!(message.contains("folder was moved"), "{message}");`. Its message names the bundle's path: "…\folder\out was moved, renamed, removed or replaced after…". The asserts before it stayed green.

Test 11, `a_link_changed_while_the_source_is_read_again_never_moves_the_export`, in the shell's crate:
- Unchanged code: 1 passed.
- Its recorded change, same file:
  - `-    let staging = Staging::create(&written)?;`
  - `+    let staging = Staging::create(&req.destination)?;`
- Result: 1 failed, exit 101. The failing assert is `matches!(outcome, ExportOutcome::Success { .. })`, which said: "got Refused { message: "publish.staging_not_removed: publish failed (io failure while creating a bundle directory…".
- The assert before it, that the second folder is empty, stayed green under this change.

Each change was put back before the next step. `git status` is empty.

**6. The pull request's text: three sentences are not true at this head (finding 2).** It does not mention a third run, or a file still being written, so ADV-2027-01-01-81 item 4 has nothing to correct there.

**7. CI at 1fe01f77b: every job ended in success.**
- I made the one call on the Windows job 164812926639 at 00:45:27Z: completed, success, at this head. The other results are from ci.txt.
- Workspace tests: Windows 164812926639, Ubuntu 164812926932, macOS 164812926791.
- Shell (typecheck, build, vitest, cargo test): 164812808970.
- tauri build: 164812809001.
- cargo fmt: 164812811542.
- Signed off: 164812809864.
- test, verify:plan and queue/site drift: 164812809466 and 164812788394.
- cfg boundary: 164812809194 and 164812788085.
- Ported notices: 164812808715 and 164812788032.
- No profile path: 164812808279.
- Which ran the 15 tests, by the workflow files and not by the job logs: the kernel's 14 on Windows; 13 of them on Ubuntu and macOS, since test 8 is for Windows only; test 11 in the shell job alone.

**8. Posture**
(a) docs/09: the piece changes no word of it. The new section there came from main.
(b) How the data plane admits a consumer: unchanged.
(c) What the page may call: unchanged.

**FINDINGS**

**1. Documentation, wording alone, does not block. The exception in limitation 135 is narrower than the code.**
- By reading, not run: if the folder is moved away while the tool writes, and a link to the moved folder is put in its place, the later steps find the real work folder through the link. The publish then succeeds. That is not "a copy".
- The same holds if the work folder alone is moved, as in row 18.
- Why it does not block: the move and the link must both fall between two steps that touch the folder. That takes a deliberate act. The longest such gap is while a large source is read again. In the first case the bundle lands in the folder that was approved, and the recorded path still leads to it.
- It is the advisor's wording, not the human's. Either apply this pair in KNOWN-LIMITATIONS.md, or name the case in the item's comment.

OLD: unless what replaces it is a copy that holds the tool's work folder too
NEW: unless the tool's work folder, or a copy of it, is in what replaces it

Clauses of the new words against the code:
- "the tool's work folder … is in what replaces it": `create_dir`, `write_inner` and the rename go by the recorded name, which leads to it.
- "or a copy of it": as answer 2.
- "unless": promises no success, as today.

**2. Documentation, wording alone, does not block. Correct the pull request's text before it is marked ready.**

Both build gates ended PASS WITH NOTES at 2f83d553e:
OLD: Both build gates are still to come; this stays a draft until they have passed.
NEW: Both build gates passed with notes, and the words they asked for are in.

The size was right at 2f83d553e. At this head, against main, it is 605 added and 36 removed, of which 463 added lines are tests:
OLD: 603 lines added and 35 removed in 12 files, of 730 lines and 12 files. 462 of the lines are tests.
NEW: 605 lines added and 36 removed in 12 files, of 730 lines and 12 files. 463 of the lines are tests.

The sentence on what stays open lacks its time. After writing begins such a publish fails, as I ran at the gate:
OLD: a folder replaced by another folder of the same name gets the bundle
NEW: a folder replaced by another folder of the same name before writing begins gets the bundle

Security: none. Correctness: none. Evidence: none.

**NOT ESTABLISHED**
- Nobody ran row 15 with a copied folder, or the case in finding 1. Both are by reading.
- I did not read the job logs for the names of the 15 tests. They lay outside my places.
- I ran only the two named tests at this head, not the whole suites. CI ran those.
- I did not run the app's window, a mapped drive or a share.

Nothing of mine is running. My script and logs are in D:/wt-data/link-0101/final567/r.

REPORT PATH: state/consults/gates/2027-01-02-a-link-that-changes-and-the-place-of-a-bundle-final-head-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
