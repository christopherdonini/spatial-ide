# The identity scan piece, commit 1 (the measurement): the worker's report, published 25eea59e

*Filed by the custodian. The worker's report (Sonnet, the high-effort worker), commit 1 of the piece under its five-line form (`governance/forms/engine/IDENTITY-SCAN-EXECUTE-WINDOW-HOOK-PREREGISTRATION.md`) and the advisor's ruling ADV-2026-12-15-06 (`state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-06-the-identity-scan-read-measure-first-on-the-branch-then-the-fix-the-hook-on-four-conditions.md`), cut from main at c06f2f507e0f86e8dcec847e43ece28fbd9a3c55 and published on the branch cut/identity-scan-execute-window-hook at 25eea59ef311728b34aa0cfc0534bfbbd0f66611. By the facts script its first call was at 2026-12-15T09:18:22.519Z and its last at 2026-12-15T09:34:55.390Z, on claude-sonnet-5-5 alone, its calls Read 10, Bash 22, Grep 2, Edit 4, SubagentHandback 1; the script lists 23 calls naming the main checkout (2 Read by input.file_path, 8 Bash by input.command, 11 Bash by cwd, 2 SubagentHandback by input.message), which its report accounts for as the git commands before the worktree, the agent definition read, and its hand-back. Received before 2026-12-15T09:35:25Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (7184 bytes, sha256 71d23eb54668cc9ee0475bd166624072ecf908efd1af38b372de7a55c5401993). Its claims are the worker's. It ran no test: the figures come from the Windows job of the branch's push run, read three times, and go to the advisor before the fix.*

---

IDSCAN MEASUREMENT COMMIT: PUBLISHED 25eea59ef311728b34aa0cfc0534bfbbd0f66611; +39/-4 over 1 files; fmt check exit 0; no-run build exit 0; cites exit 0; tests run: none

Base: c06f2f507e0f86e8dcec847e43ece28fbd9a3c55 (origin/main printed exactly that; worktree D:/wt/idscan, branch cut/identity-scan-execute-window-hook). Numstat vs base (HEAD): `39 4 engine/src/dataset.rs` (43 changed lines; limit 60).

Test at base (step 1; doc comment through closing brace, lines 2421-2456 of engine/src/dataset.rs at the base; copy is w-01-test-at-base.txt in w): 1633 bytes, sha256 82c45e64bf85e5e430972c3dd608cb3bfc2023d38caa7bd4ff4a6f6211715a36.

Changed hunks (from the diff; I read it whole; the diff file is w-03-diff.txt, taken before the commit against the base, same content as base..HEAD):
```
@@ -2401,7 +2401,6 @@ pub(crate) fn lease_for_stream(
 #[cfg(test)]
 mod tests {
     use super::*;
-    use crate::cancel::test_support::cancel_when_executing;
     use std::sync::atomic::AtomicBool;
 
@@ -2439,15 +2438,51 @@ mod tests {
         let cancel = CancelToken::new();
         let done = Arc::new(AtomicBool::new(false));
-        let canceller = cancel_when_executing(&cancel, &done);
+        let looker = {
+            let (token, done) = (cancel.clone(), Arc::clone(&done));
+            std::thread::spawn(move || {
+                let deadline = std::time::Instant::now() + std::time::Duration::from_secs(60);
+                let mut looks: u64 = 0;
+                let mut previous: Option<std::time::Instant> = None;
+                let mut largest_gap = std::time::Duration::ZERO;
+                while !done.load(Ordering::SeqCst) && std::time::Instant::now() < deadline {
+                    let at = std::time::Instant::now();
+                    if let Some(before) = previous {
+                        largest_gap = largest_gap.max(at.duration_since(before));
+                    }
+                    previous = Some(at);
+                    looks += 1;
+                    if token.is_executing() {
+                        token.cancel();
+                        return (true, looks, largest_gap);
+                    }
+                    std::thread::sleep(std::time::Duration::from_millis(1));
+                }
+                (false, looks, largest_gap)
+            })
+        };
+        let admit_started = std::time::Instant::now();
         let admitted = admit_identity(&conn, path, &schema, None, false, &cancel);
+        let admit_wall = admit_started.elapsed();
         done.store(true, Ordering::SeqCst);
-        let saw_window = canceller.join().unwrap();
+        let (saw_window, looks, largest_gap) = looker.join().unwrap();
         let _ = std::fs::remove_file(&file);
 
+        // Written to stderr directly, which the harness's output capture does not take.
+        {
+            use std::io::Write;
+            let line = format!(
+                "IDSCAN-MEASURE admitted={admitted:?} admit_ms={:.3} looks={looks} \
+                 largest_gap_ms={:.3} saw_window={saw_window}\n",
+                admit_wall.as_secs_f64() * 1000.0,
+                largest_gap.as_secs_f64() * 1000.0,
+            );
+            let _ = std::io::stderr().write_all(line.as_bytes());
+        }
+
         assert!(
             saw_window,
-            "the identity scan never ran inside the execute window"
+            "the identity scan never ran inside the execute window: {admitted:?}"
         );
```
The second assertion is untouched. run_identity_scan, cancel.rs, index.rs and the test's doc comment are unchanged. The emitted line's shape is: IDSCAN-MEASURE admitted=<Debug> admit_ms=<3 decimals> looks=<n> largest_gap_ms=<3 decimals> saw_window=<bool>. admit_ms is Instant around admit_identity alone. Each look is stamped with Instant at the top of its loop pass, and the gap is between consecutive stamps. The write is one write_all of a pre-formatted string to std::io::stderr(), so the line cannot be split.

Step 3 outputs:
- numstat: exit 0, as above (w-02-numstat.txt).
- diff: exit 0; every hunk is inside the test body or is the `use` line.
- `cargo fmt --all -- --check --color never` from D:/wt/idscan: exit 0, empty output (w-04-fmt.log). I made no layout correction.

No-run build (step 4): shared hold (hold output in m-05-hold.txt: MACHINE_HOLD, then MACHINE_RELEASED, no 96-99 code). Command: `CARGO_TARGET_DIR=D:/wt-targets/idscan TMP=D:/wt-data/idscan-measure-1215/tmp TEMP=D:/wt-data/idscan-measure-1215/tmp timeout 5400 cargo test --locked -p spatial-engine --no-run` from D:/wt/idscan. The log is w-05-build.log and its last line is rc=0. The log has no "warning" line and no mention of dataset.rs. I ran no test.

Cite check (step 6, w-07-cites.log, run after the commit): last line `verify:cites PASS — every rooted (in-tree) path:line reference across 5408 file(s) resolves. (308 loose reference(s) advised above.)` then rc=0. The loose advisories are in state/drafts files I did not touch.

Commit: one commit, `engine/src/dataset.rs` staged by path. The message is the brief's subject, a short two-line body, a blank line, then the Co-Authored-By trailer for Claude Sonnet 5.5. `git commit -s` added a Signed-off-by trailer from the repository's git config; I typed none (the address is left out of this report).

Porcelain after the publish: empty.
ls-remote: `25eea59ef311728b34aa0cfc0534bfbbd0f66611	refs/heads/cut/identity-scan-execute-window-hook`.
Push: exit 0 (the output was GitHub's "create a pull request" hint). I opened no PR and looked at no CI.

df (MB free, D: / C:):
- before the worktree: 220896 / 42573.
- before the build (after the edit): 220721 / 42571.
- after the build: 211986 / 42536.
- at the end: 211985 / 42536.
All above the floors (30720 / 40960).

Files read:
- .claude/agents/worker.md (in C:/dev/spatial-ide, before the worktree existed; the agent definition's own instruction, and I read it to follow it, not to check the model);
- D:/wt/idscan/governance/forms/engine/IDENTITY-SCAN-EXECUTE-WINDOW-HOOK-PREREGISTRATION.md (whole);
- D:/wt/idscan/engine/src/dataset.rs (lines 2390-2489, plus a grep of the file's `use` lines);
- D:/wt/idscan/engine/src/cancel.rs (lines 395-464);
- grep over D:/wt/idscan/engine/src for the helper's name;
- my own logs in D:/wt-data/idscan-measure-1215/w.
After the worktree was made I touched nothing in C:/dev/spatial-ide. The git commands before it (fetch, rev-parse, merge-base, worktree add) used that checkout as the brief ordered.

Paths needed and not given: none.

Departures from the brief or the form: none that I know of. Small choices where the form and brief were silent:
- The 60-second deadline is a literal inside the looker, because the helper's constant is private to cancel.rs.
- `use std::io::Write;` sits in a block inside the test body, so the module's `use` lines gain nothing.
- A failed stderr write is ignored (`let _ =`), so the write cannot change the test's pass or fail.
- w-01 is the only test-text copy; the w-03-diff.txt file was taken before the commit.

REPORT PATH: state/consults/gates/2026-12-15-identity-scan-execute-window-hook-measure-worker-report.md

No call was refused.
