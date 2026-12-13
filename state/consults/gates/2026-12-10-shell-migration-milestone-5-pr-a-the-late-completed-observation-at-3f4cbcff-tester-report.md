# PR 372, milestone 5's PR A: the late `Completed` observation at 3f4cbcff, made once on 2026-12-10 (ADV-2026-11-24-09 item 5; ADV-2026-12-10-15), the tester report

*Filed by the custodian. The report of the tester (Sonnet) that made the one observation of ADV-2026-12-10-15; by the facts script its first call was at 2026-12-10T07:13:33.875Z and its last at 2026-12-10T07:14:32.348Z, on claude-sonnet-5-5 alone, its calls Bash 22, Read 2, SubagentHandback 1; the 11 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T07:14:55Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (4008 bytes, sha256 e27db84ab641238948d0c1fb74433679dcefb099e339a14c593276c2193ca378). Nothing is changed. The facts script counts most calls twice (ledger 1210k), so its counts are too high; the harness's notice gives 12 tool uses.*

*The custodian's check, by this script: the patch removes the one guard line of `onDeliveryCompleted` and nothing else; the log shows one test failed and 22 skipped, at line 739 of the test file; the prediction names that line and is older than the log; the worktree is clean at the head, and its App.tsx has the head's hash.*

---

LATE COMPLETED AT 3f4cbcff5d051a543b6e463878a1f9a8236f5103: FAILED at the predicted assertion (line 739)

Model: Sonnet 5.5 (claude-sonnet-5-5), no override, no context handoff. Usage figures: none at hand.

Four failure classes for this harness:
- The harness uses the real test file and the real App.tsx through vitest.
- The result claim points to the run log below, which exists.
- The lines in this report describe this commit.
- The test reached its assertion, at the line the log names.

PREDICTION (written before the run)
- File: D:/wt-data/m5a-late-1210/lc-01-prediction.txt, mtime 2026-12-10 08:13:41 +01:00.
- Content: "Predicted failing assertion: line 739 of frontends/shell/src/App.lateResult.test.tsx (expect .filter-cancel not null after A's late Completed)".

MUTATION
- File: D:/wt-data/m5a-late-1210/lc-02-mutation.patch. The numstat is 0 added and 1 removed. The removed line is at App.tsx line 1990 at the head, inside `onDeliveryCompleted`.
- Patch (verbatim):
```
diff --git a/frontends/shell/src/App.tsx b/frontends/shell/src/App.tsx
index 4eff5d33..4e124e20 100644
--- a/frontends/shell/src/App.tsx
+++ b/frontends/shell/src/App.tsx
@@ -1987,7 +1987,6 @@ export default function App() {
           // status or in-flight scan -- before A's own cleanup has run, B holds only its own freshly
           // admitted, reset state, nothing this write could clear. The guard drops the write for the
           // non-current generation (A) itself.
-          if (admitted.dataset !== admittedDatasetRef.current) return;
           // Rider 1: "a later stream completes fully without a ceiling refusal" clears the status.
           setResidencyStatus(nextResidencyStatus({ kind: "delivery-complete" }));
           applyScanEvent({ kind: "completed" });
```

STATE BEFORE
- HEAD was 3f4cbcff5d051a543b6e463878a1f9a8236f5103, and the porcelain was empty.
- `git hash-object` and `rev-parse HEAD:frontends/shell/src/App.tsx` both gave 4eff5d333e793e644b938ef0a2f228434b8fbfa6.

THE RUN
- Command: the shared-hold shape from the brief, with the hold line unchanged and `bash D:/wt-data/m5a-late-1210/lc-run1.sh` as the test command.
- The script lc-run1.sh sets TMP and TEMP to D:/wt-data/m5a-late-1210/tmp, then runs `./node_modules/.bin/vitest run src/App.lateResult.test.tsx -t "do not overwrite B's own in-flight scan state \(baseline arm, item 7 probe\)"` from D:/wt/m5a/frontends/shell.
- Start 2026-12-10T07:13:55Z, end 2026-12-10T07:14:01Z. The hold was granted at once.
- Exit code 1, as written to lc-exit.txt.
- Counts: 1 failed, 0 passed, 22 skipped (23 tests in the file). The pattern matched this test alone, so only one run was needed.
- Log: D:/wt-data/m5a-late-1210/lc-03-run.log, 2611 bytes, sha256 feb1f66fb52294b65d01fe36a55222b114e13bb705d8fa49080b7a4b2622a361.
- First failing line, verbatim: `AssertionError: expected null not to be null`
- The log names `src/App.lateResult.test.tsx:739:59`. The assertion there reads `expect(container.querySelector(".filter-cancel")).not.toBeNull();`. It comes straight after A's late `onTerminalA("a-first-stream", { kind: "Completed", ... })`.
- The failure matches the 2026-09-23 observation recorded in the test's comment.

STATE AFTER
- I put the guard back with `git apply -R` on the patch.
- `git hash-object` for App.tsx gave 4eff5d333e793e644b938ef0a2f228434b8fbfa6, and `rev-parse HEAD:` gave the same. HEAD is still 3f4cbcff5d051a543b6e463878a1f9a8236f5103. The porcelain is empty. Line 1990 holds the guard again.

df before the run (MB available): C: 47714, D: 78094. Both were above the floors.

Departures: none. I did not run the test a second time. The wrapper script lc-run1.sh holds the test command, as the brief allowed. A background notice reported "failed" only because vitest exited 1, and the release line ran. The hold output is in lc-hold.txt.

REPORT PATH: state/consults/gates/2026-12-10-shell-migration-milestone-5-pr-a-the-late-completed-observation-at-3f4cbcff-tester-report.md

No call was refused.
