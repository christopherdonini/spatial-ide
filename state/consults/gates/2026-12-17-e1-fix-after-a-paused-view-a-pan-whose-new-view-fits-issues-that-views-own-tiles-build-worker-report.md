E-1 FIX: STOPPED: after step 12's first run was started (whole-shell vitest, still running in the background when the custodian's message arrived). Steps 12 (tsc), 13 and 14 were not run, and the branch is NOT pushed. The custodian told me to run nothing more and change nothing.

Local head fc3368beb388f2c33d2ffc8f4fad854f60a03642 (two commits, both local only). Base 9c918fcaeb76930d555980e45f62a2d43e191f26; first commit 9102b7f36439416f2eea5cc0977f126042195bfc. Worktree D:/wt/e1fix, porcelain empty. I made no ls-remote call; step 14 was never run, so the remote branch does not exist.

Facts, by step:
- Base check: rc=0. origin/main was 9c918fcae...; the worktree was cut from it.
- Tree: npm ci in both folders rc=0. The first `npm run build` failed rc=2 at tsc on two unused imports. I had started it while still editing the test file, so that was my ordering mistake. I re-ran it after the commits and it passed rc=0 (w-21).
- Facts F1 to F14: read in broad terms. The two files' symbols that the tests and edits touch matched the form (handleViewportChange order, the manager's skip line, planTileEviction, SR-A3's assertion). I did not mark each one by symbol, so that table is not complete.
- R2 (all test changes, candidateArmSession.ts at base; 01:39:36 to 01:39:45Z; w-06): exactly 4 failed, as predicted: the seam test and the F7 test at "the new view's own tiles are issued after the pan: expected +0 to be 3", the first-look test at "the shown view's own tiles are issued at the terminal: expected [ 'sh_1' ] to include 'sh_t1'", and SR-A3 at toBeNull (the over-budget text received). 109 passed. The log's rc line is `date`'s, not vitest's. The failure count shows the exit was nonzero.
- R1 (fix applied, both test files at base; 01:40:14 to 01:40:22Z; w-09): exactly 5 failed, as predicted: SR-A3, test 2, test 5, test 6, and the seam test with "Expect test to fail". The vitest exit was 1. Sha256 before and after were identical for both files: test.ts e1546a23bcfcf341cccef852bac3bc3aab1f2661c979fbbc8473dd843da5864f, refusal 31b777e0bc0a4700f88a8d2a58b8a9516feb2c139aa22aada9e6bfa34025d456. Both read RESTORED. The run printed 3 unhandled rejections (a viewport_query mock returning undefined, in tests 2, 5 and 6 at the old test text). R1 is not the head run, so I read them as outside the invalidator.
- R3 at 9102b7f: both files pass, 113/113, exit 0 (01:40:41 to 01:40:49Z; w-12). R3 again at fc3368b: 113/113, exit 0, no unhandled errors (01:56:22 to 01:56:31Z; w-19).
- Mutations, each restored (sha256 19b84e8f...76c7 before and after; `git diff --exit-code HEAD` on candidateArmSession.ts printed rc=0):
  - M1: 3 failed, as predicted (seam and F7 at the issuance message with +0 received, first-look at the sh_t1 message).
  - F-1 control: red, 3 failed, same messages as M1, so it is not green and there is no invalidator.
  - M2: test 5 failed at `expected "vi.fn()" to be called 1 times, but got 0 times`. Six refusal tests (SR-A1, SR-A2, SR-A3, SR-A4, SR-A-control, SR-A-apply-refused) failed too, recorded by name as the form allows.
  - M3: exactly 2 failed. The seam test failed at "the paused sentence is cleared at the pan: expected [] to deeply equal [ { kind: 'candidate-fill-progress' } ]", and SR-A3 failed at toBeNull. The F7 and first-look tests passed.
  - Logs are w-14 to w-17 in D:/wt-data/e1fix-build-1217/w. Observed lines were written into the seam, F7, first-look and test 5 comments by script and committed in fc3368b.
- Numstat at the first commit, against §7: refusal test 1/1 (limit 10); candidateArmSession.test.ts 228/75 = 303 (limit 300, over by 3); candidateArmSession.ts 23/0 (limit 50); residencyStatus.ts 1/1 (limit 2). Total 330 over 4 files, within 362 and 400. Class 8 for the test file's 303 over 300 (budget overrun, §7 not edited). The second commit changed 8/8 in the test file, so the head figure for that file is higher; I did not re-run numstat at the head.
- Step 12 whole shell: `npx vitest run` was started (log w-22-vitest-all.log, start 02:11:14Z). Its last line when I looked was "Blocking waiting for file lock on package cache", so it had no result. It may still be running as my process. tsc was not run. Steps 13 (verify-cites, verify-mutation, verify-test-claims) were not run, so the "mutation within 500 characters" check is unchecked.
- Disk df at the end: D: 190113 MB free, C: 98818 MB free.

Departures and open points:
- The R2 and R3 logs do not carry vitest's exit code in the rc line for w-06. Later runs print "vitest-rc".
- `evictingContext` is a file-scope function declaration, placed above the E-1 describe, because the first-look test lives in another describe. The form says a helper may sit inside the E-1 block.
- The first commit holds the `@@...@@` placeholders in the mutation comments, as the brief's step 4 asked. The second commit replaced them.
- The second commit's trailer order is Co-Authored-By, then the git-added Signed-off-by (the same for the first commit).
- The first-look and F7 tests passed under M3, as predicted. The seam test passed R2's seam failure at the issuance line, as predicted.
- Files read: the form, candidateArmSession.ts, candidateArmSession.test.ts and its refusal test, residencyStatus.ts, tileViewportStreamManager.ts, tileResidentSet.ts, WorkingCanvas.tsx, tileGridConstants.ts (all in D:/wt/e1fix), and my own logs in w. Paths needed and not given: none.

REPORT PATH: state/consults/gates/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-build-worker-report.md

No call was refused.

## Appended by the custodian, 2026-12-17, under ADV-2026-12-17-11 item 2 (state/directives/2026-12-17-advisor-ruling-adv-2026-12-17-11-e-1s-build-gets-its-second-start-the-same-worker-for-the-type-check-the-checks-and-the-push-the-stop-is-the-custodians.md)

The stop at step 12 is the custodian's. The custodian sent the worker a message on a notice that it read as the end of the run, while the worker was still at its whole-shell run, and the message stopped the worker. The runs made before the stop stand: none of them was cut by it, by the log of the whole-shell run's end. ADV-2026-12-17-11 item 1 gives the second start: the same worker, its context kept, for the type check, step 13 and step 14 only, with nothing run again and no file changed. The report of that start is filed apart.
