# lod-tier-test-sweep-keeps-lock-until-folder-removed: the worker-high's report at 264f11c5

*Filed by the custodian from the worker-high's final message, below the rule, with the two-space indent the harness adds removed. The worker-high (claude-sonnet-5-5) was dispatched as logged at 2026-12-01T09:44:04Z, and its message was received before 2026-12-01T10:05:40Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T09:43:56Z to 2026-12-01T10:04:15Z, 87 on claude-sonnet-5-5; its calls: Read 10, Bash 66, Write 14, Edit 12, SubagentHandback 1; 33 of its calls name the main checkout only as the shell's starting folder. One change by the custodian: the report gave the new test file's 66 lines whole; they are left out here, in item 2) of its DIFF, because the file's licence header names a person. The file is on the branch at 264f11c5, where the reviewer's gate reads it. As filed, 7350 bytes, sha256 419fc0e116d86ee48dc48b5380a24c64d083d81b63978f9db3aed0c60e29bf80. Its words are the worker-high's; the reviewer's gate checks them.*

---

PUSHED: 264f11c58d607bb8d0e8cde15c73d8d63bf9fc22 (branch cut/lod-tier-test-sweep-keeps-lock-until-folder-removed; no PR opened)

START CHECKS: HEAD f3c7ed02a89818f8b8fa2dad26d4062a3e36c5bf, porcelain empty, mod.rs 11094 bytes with the expected sha256, clang-cl on PATH. All passed.

DIFF (git diff f3c7ed02 HEAD), whole:
1) engine/tests/common/mod.rs (from the diff, verbatim):
@@ -152,10 +152,12 @@ fn tier_run()
 /// A live run holds its `<pid>.lock` open with no sharing, so opening it fails and its folder is
-/// skipped; a run that has exited has released it, so its folder and lock file are removed. No age,
-/// clock or process-liveness test is involved.
+/// skipped; a run that has exited has released it, so its folder is removed, and its lock file only
+/// once that folder is gone (removed here or already absent). Otherwise the lock file stays and a
+/// later sweep tries again. No age, clock or process-liveness test is involved.
 #[cfg(windows)]
-fn take_folder_and_sweep(runs: &Path, root: &Path, id: u32) -> std::fs::File {
+pub fn take_folder_and_sweep(runs: &Path, root: &Path, id: u32) -> std::fs::File {
+    use std::io::ErrorKind;
     use std::os::windows::fs::OpenOptionsExt;
@@ -180,9 +182,13 @@
-        let _ = std::fs::remove_dir_all(lock.with_extension(""));
+        let folder = lock.with_extension("");
+        let _ = std::fs::remove_dir_all(&folder);
         drop(finished);
-        let _ = std::fs::remove_file(&lock);
+        let absent = std::fs::metadata(&folder).is_err_and(|e| e.kind() == ErrorKind::NotFound);
+        if absent {
+            let _ = std::fs::remove_file(&lock);
+        }
2) engine/tests/lod_tier_sweep_keeps_lock.rs: new file, 66 lines (the custodian's scratch copy omits the file body here; it is on the branch at 264f11c5). Its tests: a_folder_that_cannot_be_removed_keeps_its_lock, a_later_sweep_removes_it_once_released, an_absent_folder_loses_its_lock; a runs folder per test under CARGO_TARGET_TMPDIR ("sweep-keeps-lock-<test>"); a held file opened with share_mode(0); sweeps under ids 4_000_000_001 and 4_000_000_002; `#[allow(dead_code)] mod common;`.

RED RUN (sweep unchanged, only `pub` added), log D:/wt-data/sweep/s-01-red.log. The held-folder trick works: the first sweep did not remove the folder (its `folder.exists()` assertion passed), so there is no OPEN item.
- Failing: a_folder_that_cannot_be_removed_keeps_its_lock, panicked at engine\tests\lod_tier_sweep_keeps_lock.rs:43:5, message "its lock file stays". The assertion line, verbatim: `    assert!(lock.exists(), "its lock file stays");`
- a_later_sweep_removes_it_once_released also failed, at its first-sweep assertion "the first sweep leaves both" (line 50). an_absent_folder_loses_its_lock passed.
- `test result: FAILED. 1 passed; 2 failed`, exit 101. The first build took 10m 08s.

GREEN RUNS
- `cargo test -p spatial-engine --test lod_tier_sweep_keeps_lock`: exit 0, log s-04-green.log, `test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out`.
- `cargo test -p spatial-engine --test lod_tier_preflight`: exit 0, log s-05-preflight.log, `test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out`.

MUTATIONS
Both mutations were applied by one node script, D:/wt-data/sweep/s-06-mutate.mjs, with argument A or B. Its size and sha256 were printed before any run: 1277 bytes, sha256 8bb14348d86b3159debe36dcc1e8e90a40d03d977c037a5df04b678ea0fd13a2. It checks mod.rs against `git show HEAD:...` and saves a copy to s-08-mod.rs.saved before writing. The restore script is s-07-restore.mjs: 872 bytes, sha256 3402b7e21e7d4e9ea7ceeee641278d0925b7b087efb11895cf11297ac6b7c021. The committed mod.rs sha256 is fc99d64de63beb3777c999fd665f0284b49cb2b46b34cd57e0bfd001de97034a.
- A: `if absent {` became `if absent || true {`, so the lock file is removed whatever the folder's state. Mutant sha256 9ec6250976290fd5088a5d83ce5da5b7cb2ab3c4ab98b736db2986463a856296. Log s-09-mutA.log, exit 101, 1 passed and 2 failed. The first test turned red at line 43, "its lock file stays"; the second test also failed.
- B: `if absent {` became `if absent && false {`, so the lock file is never removed. Mutant sha256 ba6a605b55f0160b58034d2feb91fbad6478ff2c07d77f1797e9ba11ecafeee1. Log s-10-mutB.log, exit 101, 1 passed and 2 failed. a_later_sweep_removes_it_once_released turned red at line 57, "and then its lock file". an_absent_folder_loses_its_lock also failed (line 65). The first test stayed green, as it should.
- After each restore the sha256 was fc99d64d... and matched the committed file ("MATCH"). `git status --porcelain` printed nothing after each. Neither mutation stayed green.

CHECKS
- `cargo fmt -p spatial-engine -- --check`: exit 0.
- numstat f3c7ed02 to HEAD: mod.rs 11 insertions, 5 deletions; the new test file 66 insertions, 0 deletions. Two files, 82 lines in all, within the 90 limit.
- `node scripts/plan/verify-cites.mjs`: exit 0 (recorded in s-13-rc.txt, log s-13-cites.log), "verify:cites PASS". An earlier run in the same call and one under `timeout 110` gave no exit code I could use; the s-13 run settles it.
- Commits, both with `-s -F`, no email and no typed sign-off:
  - b756b3f11b65158182b9a4b5173636e34231e0e1 test: engine/tests: a folder the tier sweep cannot remove keeps its lock file (red; lod-tier-test-sweep-keeps-lock-until-folder-removed)
  - 264f11c58d607bb8d0e8cde15c73d8d63bf9fc22 fix: engine/tests: the tier sweep removes a finished run's lock file only once its folder is gone (lod-tier-test-sweep-keeps-lock-until-folder-removed)
- Push, in its own call: new branch cut/lod-tier-test-sweep-keeps-lock-until-folder-removed -> origin, tracking set, no force. Porcelain is empty after it.

DF (MB free, C: / D:)
- Before the red hold: 41339 / 42561. After it: 41328 / 40969.
- Before the green hold: 41328 / 40969. After it: 41328 / 40964. This hold's own pre-run df went into the background output, which I did not read; the figures are the after-red ones plus the follow-up df.
- Before the preflight hold: 41328 / 40964. After it: 41328 / 40841.
- Mutation A hold: 41328 / 40841 before and after. Mutation B hold: 41328 / 40841 after.
- Every reading was above the floors (C: 40960, D: 30720).

DEPARTURES AND NOTES
- I read .claude/agents/worker.md from the worktree D:/wt/sweep, not the main checkout, because the brief forbids reading the main checkout.
- The first test file draft was 102 lines, which broke the 90-line budget. I rewrote it to 66 lines before the red run, so no earlier draft was run.
- Mutations were written as `|| true` and `&& false` on the `if absent` guard, so `absent` is still used and there are no new warnings.
- Hold runs were completion-notice only. The 120 s foreground limit pushed one chained command (fmt, numstat, verify-cites) to the background. I re-ran verify-cites in the background to get its exit code.
- No stops. The test file passes `#[allow(dead_code)]` on `mod common;`, as the other test binaries rely on. Model observed: Sonnet 5.5, no override, no handoff.
- Pre-gate self-check: no cross-module seam; the only caller of the now-`pub` function is the new test file, plus `tier_run` as before. Each completion claim above points to a named log. The tests reach their intended assertions (the red run showed line 43 and the folder assertion before it). No user-facing messages.
