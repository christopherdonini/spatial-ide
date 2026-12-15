# The second-open suite's EPERM at cleanup (e2e-second-open-scratch-folder-eperm-at-cleanup): the correction worker's report, round 1, published a402f48d

*Filed by the custodian. The correction worker's report (Sonnet), round 1 under ADV-2026-12-15-01 item 1 (`state/directives/2026-12-15-advisor-ruling-adv-2026-12-15-01-the-cause-line-block-one-correction-round-a-class-2-amendment-the-reviewers-attempt-2-the-kept-lead-stops.md`) and the form's Amendment 1 (`governance/forms/frontends/E2E-SECOND-OPEN-EPERM-CAUSE-LINE-PREREGISTRATION.md`), the branch cut/e2e-second-open-eperm-cause-line at a402f48d8de9539d3091cf5e7cba9160c06b8c7b, one commit on 96ad46bc, draft PR 417. By the facts script its first call was at 2026-12-15T01:10:01.059Z and its last at 2026-12-15T01:12:40.312Z, on claude-sonnet-5-5 alone, its calls Bash 20, SubagentHandback 1. The 10 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the script lists none that names it. Received before 2026-12-15T01:13:08Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (3834 bytes, sha256 6153d0fde6ff26f749159a8658e419d45098c132dc18a0f730e5eee074bdcf58). The reviewer's attempt 2 on this head is filed beside it (`state/consults/gates/2026-12-15-e2e-second-open-eperm-cause-line-build-reviewer-attempt-2.md`, gate-log row 1130).*

---

EPERM CAUSE LINE CORRECTION 1: PUBLISHED a402f48d8de9539d3091cf5e7cba9160c06b8c7b; +4/-4 against 96ad46bc; piece total 30 lines over 1 file (26 added, 4 removed); words by script 5 of 5; checks exit 0; node --check exit 0; cite check exit 0

Step 1 (w-01-words.log in D:/wt-data/eperm-cause-r1-1215/w). The report's sha256 is 259f48165e68306776f876dd2605ce121f7d8c18fd8820668da1454b93e7b912, equal to the one the form's Amendment 1 item 3 gives. Each text was found exactly once in its finding.
- f1, 99 bytes, sha256 94cb7c12d1e0673147c36dd2ae32d8c0084fe5e2a24c55fba519c33d38d09bcc: the suite holds no pid for app B (B was not started, or attachSecondApp threw before returning one)
- f2, 51 bytes, sha256 f4675f309de0187458005bfe6ba90e978e5cfbd40bcd402513c6d9eedd3500c5: its contents could not be listed whole (${e?.code})
- running, 41 bytes, sha256 2bffc2ee7ce8081e8d9d634b7f691f20388d902cdc1002195221dedc86fd7c0a: a process with B's pid ${pidB} is running
- not running, 42 bytes, sha256 90cc15f753f9479d380d58fa99516086b47c5ebdb294e210c2977645a7fe5c1a: no process with B's pid ${pidB} is running
- other code, 44 bytes, sha256 604877fc9c3ab1e0407c409669c6b2ec997f719c805650ce611a95e949b99427: the check of B's pid ${pidB} gave ${e?.code}

Step 3 (w-03-checks.log, rc=0), all OK:
- numstat against 96ad46bc is second-open.mjs only, 4 added and 4 removed.
- The five Old strings are absent, and each New is present once inside its quotes.
- Against the base 43927c3c: one file, 26 added and 4 removed, under the ceiling of 40.
- The 8 base lines that hold console. are byte-equal in the working tree.
- No byte above 0x7F.
- Counts base to tree: setTimeout 1 to 1, sleep 4 to 4, taskkill 1 to 1, retry 1 to 1, .stop( 4 to 4, kill( 0 to 1.
- node --check exit 0.
- Cite check (w-04-verify-cites.log) exit 0: "verify:cites PASS ... 308 loose reference(s) advised".

The hunks from git diff 96ad46bc HEAD, verbatim (the quoted line and the hunk headers come from the diff before the commit; they are the same as the diff after it):
@@ -118,13 +118,13 @@ function releaseLineIn(fromByte) {
-  let proc = "app B was never started";
+  let proc = "the suite holds no pid for app B (B was not started, or attachSecondApp threw before returning one)";
-      proc = `app B's process ${pidB} is running`;
+      proc = `a process with B's pid ${pidB} is running`;
-      proc = e?.code === "ESRCH" ? `app B's process ${pidB} is not running` : `app B's process ${pidB} gave ${e?.code}`;
+      proc = e?.code === "ESRCH" ? `no process with B's pid ${pidB} is running` : `the check of B's pid ${pidB} gave ${e?.code}`;
@@ -132,7 +132,7 @@
-    left = `it could not be read (${e?.code})`;
+    left = `its contents could not be listed whole (${e?.code})`;

Porcelain after the publish: empty.
ls-remote: a402f48d8de9539d3091cf5e7cba9160c06b8c7b refs/heads/cut/e2e-second-open-eperm-cause-line
df -m at the start: D: 230904 MB free, C: 43469 MB free. At the end: D: 230904, C: 43463. Both are above the floors.

Files read:
- From origin/main, via git show, in full: the form, the ruling, and the reviewer's report (its section 9 was read, and the script read the whole report).
- frontends/shell/e2e/second-open.mjs, by grep and by diff.
- The scripts and logs in w: w-01-words.mjs, w-02-edit.mjs, w-03-checks.mjs, w-05-msg.txt, and the logs.

Paths needed and not given: none.
Departures from this brief, the form or the ruling: none. The pull request was not touched. The commit message has a short body line before the trailer ("Class 2 correction round 1 under ADV-2026-12-15-01 item 1 ..."), and the trailer is the last line. The commit used -s as ordered, which adds the Signed-off-by line by git itself.

REPORT PATH: state/consults/gates/2026-12-15-e2e-second-open-eperm-cause-line-correction-1-worker-report.md

No call was refused.
