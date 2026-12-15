# The second-open suite's EPERM at cleanup (e2e-second-open-scratch-folder-eperm-at-cleanup): the build worker's report, published 96ad46bc

*Filed by the custodian. The build worker's report (Sonnet) under the five-line form (`governance/forms/frontends/E2E-SECOND-OPEN-EPERM-CAUSE-LINE-PREREGISTRATION.md`), the branch cut/e2e-second-open-eperm-cause-line at 96ad46bc11ddeb86704c9f865c4484c4a6e51468, draft PR 417 into main, opened by the custodian. By the facts script its first call was at 2026-12-15T00:25:29.833Z and its last at 2026-12-15T00:28:38.957Z, on claude-sonnet-5-5 alone, its calls Bash 18, Read 6, Grep 2, SubagentHandback 1. The script lists two commands into the main checkout, its calls 1 and 2, the fetch and the worktree add that the brief names; the 9 calls it lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-15T00:29:10Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (7366 bytes, sha256 74986c43e78ee5cdb2d7975f945272251fd82b7b7d7fb72d6e5df6574fbc365c). Its section "Lead: the kept stores (item 5)" is a lead, not gate evidence. The reviewer's gate on this head is filed beside it (`state/consults/gates/2026-12-15-e2e-second-open-eperm-cause-line-build-reviewer.md`, gate-log row 1129).*

---

EPERM CAUSE LINE BUILD: PUBLISHED 96ad46bc11ddeb86704c9f865c4484c4a6e51468; +26/-4 over 1 files; checks exit 0; node --check exit 0; cite check exit 0; kept-store lines read: 0, untrue: 0

Base: 43927c3ca8cafaab300d60450ec17153231a706a (origin/main). numstat: `26 4 frontends/shell/e2e/second-open.mjs` (30 changed lines, ceiling 40).

Step 3 output, whole (w-03-checks.log, rc=0):
```
26	4	frontends/shell/e2e/second-open.mjs
ok   one file, second-open.mjs
ok   <=40 changed lines (30)
ok   every base console. line present byte-equal in tree (8)
ok   could-not-remove line equal
ok   no byte above 0x7F
ok   setTimeout base=1 tree=1
ok   sleep base=4 tree=4
ok   taskkill base=1 tree=1
ok   retry base=1 tree=1
ok   .stop( base=4 tree=4
ok   kill( base=0 tree=1 (+1)
ok   node --check exit 0
```

Diff `git diff 43927c3ca HEAD` (verbatim):
```
@@ -16,7 +16,7 @@
-import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, statSync } from "node:fs";
+import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, statSync } from "node:fs";
@@ -116,12 +116,34 @@ function releaseLineIn(fromByte) {
-function dropFolders() {
-  for (const path of [FOLDER_P, WV2_B, SCRATCH]) {
+// The cause line (e2e-second-open-scratch-folder-eperm-at-cleanup; ADV-2026-12-14-15 item 4): printed only when a folder cannot be removed; it waits for nothing, retries nothing and stops nothing.
+function causeLine(role, path, pidB) {
+  let proc = "app B was never started";
+  if (pidB !== null && pidB !== undefined) {
+    try {
+      process.kill(pidB, 0);
+      proc = `app B's process ${pidB} is running`;
+    } catch (e) {
+      proc = e?.code === "ESRCH" ? `app B's process ${pidB} is not running` : `app B's process ${pidB} gave ${e?.code}`;
+    }
+  }
+  let left;
+  try {
+    const names = readdirSync(path, { recursive: true }).sort();
+    left = names.length === 0 ? "nothing" : names.length <= 20 ? names.join(", ") : `${names.slice(0, 20).join(", ")}, and ${names.length - 20} more`;
+  } catch (e) {
+    left = `it could not be read (${e?.code})`;
+  }
+  return `second-open: the cause, for ${role}: ${proc}; left in it: ${left}`;
+}
+
+function dropFolders(pidB) {
+  for (const [path, role] of [[FOLDER_P, "folder P"], [WV2_B, "B's WebView2 data folder"], [SCRATCH, "the store"]]) {
     try {
       rmSync(path, { recursive: true, force: true, maxRetries: 10, retryDelay: 500 });
     } catch (e) {
       console.error(`second-open: could not remove ${path}: ${e.message}`);
+      console.error(causeLine(role, path, pidB));
     }
   }
 }
@@ -185,7 +207,7 @@ async function main() {
-    dropFolders();
+    dropFolders(b?.pid);
```
(The two early `return dropFolders();` calls are unchanged.)

Failure branch, read in code (not run). Printed only after the unchanged "could not remove" line, one cause line per failing folder, as `second-open: the cause, for <role>: <process>; left in it: <left>`.
- process: pidB null/undefined (the early returns, or attachSecondApp failed so b is null) prints "app B was never started". `process.kill(pidB, 0)` returning prints "app B's process N is running". ESRCH prints "... is not running". Any other code prints "... gave <code>" (EPERM is the likely one on Windows).
- left: empty folder prints "nothing". 1 to 20 names print sorted and joined by ", ". More than 20 print the first 20, then ", and <n> more". A readdir throw prints "it could not be read (<code>)".
- Note: a pid that b.stop() has already killed gives ESRCH, so "not running" is the expected reading after a normal stop.

Cite check: rc=0, "verify:cites PASS ... 5364 file(s)". No line names second-open.mjs (grep of w-04-verify-cites.log returned nothing). Porcelain before the commit showed only second-open.mjs. Porcelain after the publish is empty. ls-remote: `96ad46bc11ddeb86704c9f865c4484c4a6e51468	refs/heads/cut/e2e-second-open-eperm-cause-line`. df -m /d /c: D: 230904 MB free, C: 43495 MB free, at the start and the end (the same figures at the start, at the cite check and after the publish; none after the read).

Lead: the kept stores (item 5)
Search: grep -n -i for kept, left in place, keep, leav, retain, preserv; and for rmSync, unlink, scratch, SCRATCH, LOCALAPPDATA, store, "scratch store", "store is/was", over reopen.mjs and admission-remediation.mjs.
- Neither file prints a line saying the store or scratch store is kept or left in place. Matches that do not qualify:
  - reopen.mjs, a returned string in the e2e step near the open-elsewhere refusal: "...the open and its two clauses are kept". That is about the window's open, not the store.
  - admission-remediation.mjs, a "leaving it running" line: about the app, not the store.
  - Other keep/leave hits are comments or unrelated errors.
- What removes the stores, so no kept line is needed:
  - reopen.mjs, `dropFolders`: `rmSync(path, { recursive: true, force: true, maxRetries: 10, retryDelay: 500 })` over FOLDER_P, Q, P2, P3, C, SPARE, R, DATA_DIR and SCRATCH. A failure prints `reopen: could not remove ${path}: ${e.message}`, which is a true statement when it prints.
  - admission-remediation.mjs: `rmSync(SCRATCH_STORE, { recursive: true, force: true })` on the missing-fixture early return and on the attach/launch-failure early return. In the final cleanup it runs in a try after `browser.close()`. A failure prints `admission-remediation: the scratch store ${SCRATCH_STORE} was not removed: ${e.message}`. The print comes after the failed removal, so it is true.
- Verdict: 0 kept-store lines, 0 untrue, so there is no Old/New to propose.
- Other suites I saw print one (not read further): colour-refill.mjs ("the scratch store is kept: ${SCRATCH}..."), conditions-baseline.mjs ("the scratch store (the app's data store) is kept: ${SCRATCH}..."). I also saw a "the render trace is kept" line in conditions.mjs and conditions-baseline.mjs. The grep also showed colour.mjs printing `could not remove ${path}`.

Files read: the form (governance/forms/frontends/E2E-SECOND-OPEN-EPERM-CAUSE-LINE-PREREGISTRATION.md), second-open.mjs whole, lib.mjs (attachSecondApp and its return object, which holds `pid: child.pid` and `stop`), and grep-sized and sed-sized reads of reopen.mjs and admission-remediation.mjs. Scripts and logs are in D:/wt-data/eperm-cause-1215/w (w-01 to w-05).
Seam cite: lib.mjs, the return object of `attachSecondApp`, gives `pid` and `stop`. Caller grep: `dropFolders(b?.pid)` in second-open.mjs's `finally` is the only caller of the new function.
Paths needed and not given: none.
Departures from the brief or form: none. I added one body line to the commit message citing the seam (lib.mjs `attachSecondApp`'s return object), which the brief did not forbid. The commit is signed off by `git commit -s`, and no PR was opened.
Pre-gate self-check:
- Cross-module use: `pid` is the field `attachSecondApp` returns.
- Completion claims: each is backed by the w-03 and w-04 logs.
- User-facing message: the cause line describes code present in this commit.
- Failure branch: not reached by any run here (reading only), as the form says.
Model: Sonnet 5.5 per the harness note, no override. No context handoff received or produced.

REPORT PATH: state/consults/gates/2026-12-15-e2e-second-open-eperm-cause-line-build-worker-report.md

No call was refused.
