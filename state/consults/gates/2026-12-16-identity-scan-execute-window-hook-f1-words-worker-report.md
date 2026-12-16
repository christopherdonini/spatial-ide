IDSCAN F1 WORDS: PUBLISHED f94e0b9f66f9e24cd1574b73801b629224179820; parent fe486c64b5ab2daa5e2226ad11374ce57f1b6031; +9/-6 over 2 files; non-comment changed lines 0; verify-mutation exit 0

Check-first: HEAD = fe486c64b5ab2daa5e2226ad11374ce57f1b6031; status porcelain empty; ls-remote = H0.

Apply log (w-02): old lines were the three `RECORDED MUTATION M-1: ` lines in engine/src/dataset.rs and the three M-2 lines in engine/src/index.rs (printed verbatim in the diff below as the - lines). sha256 dataset.rs before 7376ef0d33e6347f4e7afdc5fd90dcdc29c70a8fa9782b842160e751568a4b84, after 97fe391ba32c38ec5227ac563710803d31e9bf82681b63469c135d807ad71136. index.rs before 21e8c6d87894429877573bc8ff42043764e095cb8162da4a9cea15c1162700a7, after fbd2b7754fc2b627dce9dd2ea21cf520741f062600e2df81c7411343b26209ce. New line lengths: dataset 99, 96, 97, 93, 23; index 99, 99, 98, 95. None over 100. rc=0.

Diff H0..HEAD (the same as the pre-commit diff -U0), numstat 5/3 dataset.rs, 4/3 index.rs:
```
@@ dataset.rs -2422,3 +2422,5
-    /// RECORDED MUTATION M-1: `run_identity_scan` called outside the guard in `admit_identity`.
-    /// Predicted outcome: this test fails at its first assertion (`saw_window`, "the identity scan
-    /// never ran inside the execute window"), because the scan never ran inside the execute window.
+    /// RECORDED MUTATION M-1 (observed at `fe486c64b5ab2daa5e2226ad11374ce57f1b6031`, three runs):
+    /// `run_identity_scan` called outside the guard in `admit_identity`. Observed outcome: this
+    /// test fails at its first assertion (`saw_window`) each time, with "the identity scan never
+    /// ran inside the execute window: Err(Cancelled)", because the scan never ran inside the
+    /// execute window.
@@ index.rs -914,3 +914,4
-    /// RECORDED MUTATION M-2: `Self::scan` called outside the guard in the index build.
-    /// Predicted outcome: this test fails at its first assertion (`saw_window`, "the index scan
-    /// never ran inside the execute window"), because the scan never ran inside the execute window.
+    /// RECORDED MUTATION M-2 (observed at `fe486c64b5ab2daa5e2226ad11374ce57f1b6031`, three runs):
+    /// `Self::scan` called outside the guard in the index build. Observed outcome: this test fails
+    /// at its first assertion (`saw_window`) each time, with "the index scan never ran inside the
+    /// execute window: Some(Cancelled)", because the scan never ran inside the execute window.
```
Checks: diff --numstat rc=0 (two files only, as predicted); non-comment changed-line count 0 (rc=0); diff --check rc=0 (no output); verify-mutation after commit: "verify:mutation PASS — all 0 new test(s) have a recorded mutation naming them." rc=0 (a self-check of names, not an observation of a mutation). No build, test, cargo, npm or tsc run.

After publish: ls-remote = f94e0b9f66f9e24cd1574b73801b629224179820 refs/heads/cut/identity-scan-execute-window-hook; porcelain empty. No gh call.

Files read: the reviewer report at commit 0b252d1a (via git show), engine/src/dataset.rs and engine/src/index.rs (by the apply script). Files written in D:/wt-data/idscan-f1-1216/w: w-01 to w-08 (script, logs, diff, commit message).
Paths needed and not given: none.
Departures from the brief: none (diff checks were run in one shell call, each to its own log with rc written; the commit was made by commit-message file w-07 with a one-sentence body).

REPORT PATH: state/consults/gates/2026-12-16-identity-scan-execute-window-hook-f1-words-worker-report.md

No call was refused.
