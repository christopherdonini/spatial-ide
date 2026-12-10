*Filed by the custodian: the hand-back of the worker of the recovery offer's Part 1 correction (Amendment 32 item 7), which stopped after its red commit a62e72d757bb50c09936c6a7f377f748e6ee3d2b (Amendment 33). The worker (claude-sonnet-5-5) was dispatched at 2026-11-28T11:00:43Z (date -u). By the facts script its records run from 2026-11-28T11:00:37.986Z to 2026-11-28T11:05:53.996Z, every one on claude-sonnet-5-5; it made 72 Bash calls, 26 Read calls, 2 Edit calls, 2 Write calls and its hand-back; 36 of its calls show the main checkout only as their working folder, and 2, its first two, read `.claude/agents/worker.md` there (Amendment 33 item 7). Its hand-back is below as received, with the harness indent removed: 5053 bytes, sha256 c4c4a04e81a522beed5b692d0437df028a3c62759ffa9853aa6b7e8d413cfa4e. Its words are the worker's. Its line counts are its own; git's are in Amendment 33 item 1. Its reading of I13 is not the form's: Amendment 33 items 2 and 4.*

---

a62e72d757bb50c09936c6a7f377f748e6ee3d2b is the pushed head. I STOPPED after step 1 on I13's case (H4 false on Windows), so steps 2 to 11 were not run. The tree is clean, and HEAD equals origin's branch at that hash.

**What I did**
- Start check: HEAD and origin's branch were ffef5945852de68bdaa9c8d90d725566823451b1 and the tree was clean. Before it, df showed C: 41414 MB and D: 16849 MB.
- npm ci ran in frontends/shell and in renderer/bundle-viewer, each in its own call, both rc 0. The logs are D:/wt/recov-logs/cr-02-npmci-shell.log and cr-03-npmci-viewer.log.
- Commit a62e72d7, `test: the recovery offer's Part 1, K-C43 and S-11 red before their code`, holds only kernel/tests/recovery.rs (+111) and frontends/shell/src/project/RecoveryOffer.test.tsx (+39). The push was its own call.
- Commit message: `git commit -s` added a Signed-off-by line with the git user's email address. I did not type it. The brief says both "use -s" and "no email address", and -s forces the address into the message. I cannot amend. The later commits will have the same issue unless you rule on it.

**K-C43 and S-11 at the red commit**
- S-11 (`vitest run src/project/RecoveryOffer.test.tsx`, log cr-04-s11-red.log) is red where Amendment 31 says. It fails at case 1's logs equality, RecoveryOffer.test.tsx:220, "case 1's line: expected [] to deeply equal [ { … } ]", with the other 7 tests passing.
- K-C43 is not a valid red run. It was run under a hold with `CARGO_TARGET_DIR=D:/wt/recov-target cargo test --locked -p spatial-kernel --test recovery a_start_whose_session_store`, rc 101, log cr-05-kc43-red.log. Steps (1) and (2) passed, and it fails at step (3)'s refusal assertion, kernel/tests/recovery.rs:953. The panic message is: `(3) a store that cannot be read is refused; the start answered Ok(ListRecoverableResponse { records: [RecoverableRecord { record: "unsaved-2125411a916bd04538062e7f192ec4cc", … data: Found }], more: false })`.
- The reply names the record. The form (Amendment 31 item 4, "Red runs") calls that "a finding, not a red run": the folder stayed readable and H4 is false. `icacls` succeeded (its status is asserted), and `read_dir` still succeeded.

**Cause, probed**
- This shell is a Windows token at High Mandatory Level in the Administrators group. A list-folder deny does not stop `std::fs::read_dir` for such a process.
- Probe 1, a node script, cr-06-probe.mjs. `icacls <dir> /deny *S-1-1-0:(RD)` returned rc 0, `icacls` showed `Everyone:(DENY)(S,RD)`, and `fs.readdirSync` still listed the folder.
- Probe 2, a rustc-built exe, cr-07-probe.rs. After the same deny, `std::fs::read_dir` returned `Ok`.
- My reading, not tested: the directory open uses backup semantics, and an admin token holds SeBackupPrivilege, so the deny is bypassed. GitHub's Windows runner user is also an administrator, so H4 is likely false there too. That is I13's case.
- Not tested: the Linux and macOS runners (mode 0o000 as a non-root user).
- Another case from the same probe. A file at the store path gives `read_dir` kind `NotADirectory` (os error 267) on Windows, not `NotFound`. That would refuse on all three runners without a seam. It is not the form's mechanism ("the folder is there"; item 9 (a) says the Windows kind was not established). It is a form change, so it is for the advisor, not me.

**What I did not do**
- No product code, no K-C43 green, no mutations, no word changes, no R-S13, no J comments, no count, no step-9 checks.
- I did not choose another mechanism for the unreadable folder. Which one to use is for the advisor or custodian.
- Read-only prep: the Old and New texts for the word changes were not copied yet.
- One reading to confirm: for D-4's §15.4 Old, the report's double-backtick span is `` ``Reused: `skp.version_unsupported`. `skp.recoverable_record_locked` `` `` with a trailing space. SKP-V0.md line 1636 has a comma straight after the last backtick. I read the trailing space as code-span padding, so the Old would be without it. This needs your confirmation before I use it.

**Push runs, listed once at 2026-11-28 (status as it stood)**
- Two sets at a62e72d7, from two events on the branch.
- Completed success in both sets: Ported notices, Rust fmt.
- Completed success in the first set only: DCO sign-off, Exposure scan.
- In progress in both: Governance CI, Product CI — shell, Product CI — Rust workspace (databaseIds 46138093478 and 46138088870). The Rust workspace job is where the three runners run K-C43. I did not wait, so the red run on each runner is not yet seen. Expect the same finding if H4 is false there.
- At ffef5945 all runs are success.

**Departures**
- None besides the -s email line and the stop. K-C43 is 111 lines against the form's estimate of about 65. The kernel tests group is about 1,299 of 1,510 by my edit, not the custodian's count.

**Files**
- D:/wt/recov/kernel/tests/recovery.rs
- D:/wt/recov/frontends/shell/src/project/RecoveryOffer.test.tsx
- Logs and probes: D:/wt/recov-logs/cr-04-s11-red.log, cr-05-kc43-red.log, cr-06-probe.mjs, cr-07-probe.rs
