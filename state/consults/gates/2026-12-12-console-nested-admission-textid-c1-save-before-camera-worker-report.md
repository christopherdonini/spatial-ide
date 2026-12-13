# The fix of console-nested-admission-textid-c1-save-before-camera at d44ae680, the worker's report

*Filed by the custodian. The report of the worker (Sonnet), the fix from its five-line form on main, which published d44ae680; by the facts script its first call was at 2026-12-12T14:06:06.061Z and its last at 2026-12-12T14:07:07.522Z, on claude-sonnet-5-5 alone, its calls Bash 18, SubagentHandback 1; the 9 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its first two calls name the main checkout, for the fetch and the worktree add its brief gave it, and no later call does. Received before 2026-12-12T14:07:25Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (3221 bytes, sha256 c8d035a3a44d0661cb8e664cd0831b1d741ffc6bb9adf9cfa734ee92fd6f4e0a). Nothing is changed.*

*The custodian checked at the published head: origin's branch is at d44ae680, one commit over main at 70db3d01, where the form (`governance/forms/frontends/CONSOLE-NESTED-ADMISSION-TEXTID-C1-SAVE-BEFORE-CAMERA-PREREGISTRATION.md`) is; by git, the difference is +10/-3 in `frontends/shell/e2e/admission-remediation.mjs` alone; the draft pull request 407 is open at it. The report is filed as it came.*

---

TEXTID-C1 FIX: PUBLISHED d44ae680fc6b10774b085ad5a179e5bf42cf8736; base 70db3d01c55f64e3f0d2d981c1a2217b8cb9bbab; +10/-3 in 1 file; node --check exit 0; checks pass

Base: 70db3d01c55f64e3f0d2d981c1a2217b8cb9bbab. The form's Scope line says 14 added and 4 removed.

Step 2 output, same at the working tree and at the head (git diff --numstat, then the script's checks):
10	3	frontends/shell/e2e/admission-remediation.mjs
PASS one file / PASS <=14 added / PASS <=4 removed / PASS wait line 0, 1, 2 (equal to TEXTID''s, but TEXTID' to TEXTID-C1) / PASS stepTextidC1 count 2 / PASS each with consoleHandle. Script exit 0 both times; node --check exit 0.

Diff (step 3, verbatim, hunk headers kept):
@@ -761,7 +761,7 @@ stepTextidC1 signature
-async function stepTextidC1(page) {
+async function stepTextidC1(page, consoleHandle) {
@@ -795,6 +795,10 @@ after the `if (!opened.ok) throw new Error(`TEXTID-C1 ${stepId}: ...` line
+    // the choice's open is drawn, and so has a camera, before anything saves, as in TEXTID'.
+    await waitForSettle(() => consoleHandle.renderTrace(), { quietMs: 3000, timeoutMs: 45_000 });
+    const frac = fractionOf(await page.evaluate(() => window.__SPATIAL_E2E__.capturePixels()));
+    if (frac <= 0.02) throw new Error(`TEXTID-C1 ${stepId}: canvas non-background fraction ${(frac * 100).toFixed(2)}% <= 2% after the choice`);
@@ -807,7 +811,10 @@ part (1) save
-    if (answer !== "asked") throw new Error(`TEXTID-C1 (1): e2eSaveProjectToFolder answered ${JSON.stringify(answer)}, expected "asked"`);
+    if (answer !== "asked") {
+      const strip = await page.evaluate(() => Array.from(document.querySelectorAll(".save-notice"), (e) => e.textContent));
+      throw new Error(`TEXTID-C1 (1): e2eSaveProjectToFolder answered ${JSON.stringify(answer)}, expected "asked"; the save-notice strip read ${JSON.stringify(strip)}`);
+    }
@@ -1259,7 +1266,7 @@ main
-    await runStep("TEXTID-C1", 600_000, () => stepTextidC1(page));
+    await runStep("TEXTID-C1", 600_000, () => stepTextidC1(page, consoleHandle));
(The full -U3 diff is at D:/wt-data/textid-c1-1212/w/w-03-diff.txt.)

After publish: git status --porcelain empty. ls-remote: d44ae680fc6b10774b085ad5a179e5bf42cf8736 refs/heads/cut/console-nested-admission-textid-c1-save-before-camera. One commit past the base; signed off; trailer as briefed. No pull request opened.

df (/d = D:, /c = C:; the first call's "D:" form failed, so I re-ran df with /d and /c). Start and end were the same: D: 150527 MB free, C: 45439 MB free. Both are above the floors.

Files read: the form; admission-remediation.mjs (stepTextid, stepTextidC1, main, and the lines around them). Files written in w: w-01.mjs (the change script), w-02.mjs (the checks), w-03-diff.txt, w-04-checks-wt.txt, w-05-msg.txt, w-06-checks-head.txt.

Paths needed and not given: none.

Departures from the brief or the form: none. The change script found each Old exactly once. The comment line is my own words, as briefed. The `strip` read uses `Array.from(..., (e) => e.textContent)`. Not run: cargo, npm, any suite or build.

REPORT PATH: state/consults/gates/2026-12-12-console-nested-admission-textid-c1-save-before-camera-worker-report.md

No call was refused.
