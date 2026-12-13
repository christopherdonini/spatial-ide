# PR 370 (b2-piece-1c-step-3-recovery-offer): Amendment 86's round, the worker's report, published at 771bc279

*Filed by the custodian. The report of the second worker (Sonnet, worker), the second dispatch of PR 370's Amendment 86 round, which rebuilt it and published 771bc279; by the facts script its first call was at 2026-12-12T08:12:27.999Z and its last at 2026-12-12T08:25:01.479Z, on claude-sonnet-5-5 alone, its calls Bash 74, Read 18, Write 2, Edit 30, SubagentHandback 1; the 37 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T08:25:34Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (7400 bytes, sha256 0954921e58faf6ee756870ff1c89cdcf72a0f5a673c61430d0fc22ead569846f). Nothing is changed. The worker did not read the exit code of its run of verify-quotes; the custodian read that run's log, whose last line is "verify:quotes PASS — 276 checked, 244 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 971 ruling cites resolved, 0 ruling-cite errors.", with no FAIL line, and did not run verify-quotes at 771bc279 itself.*

---

AMENDMENT 86 ROUND: PUBLISHED 771bc2791d95d81fea1895df8da452a4fa964335; T 06477a41683671fa9ab24e1e8850bab068cf8705; H1 86eec72ed48044c5c8947a76d8258d09ba2305e3; T5 red as predicted yes; T6 and T7 green at T yes; green at H1 yes; tsc at H1 exit 0; mutations red 3 of 3; counts shell product 474, shell tests 829; verify 3 of 3 exit 0 (see caveat on verify-quotes)

Model: Sonnet 5.5 as defined; no override; no handoff received or produced.

Steps (all files in D:/wt-data/recov-f1-1212/w):
- Pre-checks passed. HEAD was C1, porcelain empty, ls-remote printed C1, both keep refs matched. SIZES check (w-20-sizes.mjs, w-20-sizes-out.txt) matched the three reference files, exit 0.
- w-21-plan.md holds my reading: what T5, T6 and T7 test, the seam, and the three mutation edits. Short form here:
  - T5: an issued tile request under the recovered filter ends the not-applied line.
  - T6: refused tile requests leave the line standing.
  - T7: another filter object, or a dataset no longer admitted, ends nothing.
  - Seam: the optional dep `onTileRequestIssued` in `CandidateArmSessionDeps` (candidateArmSession.ts), called at the manager's `onBatch` and `onTerminal` inside `startCandidateArmSession`. App.tsx passes it, with the dataset guard, and it calls `endMarkIssued`.
  - The plan-time loop over `outcome.issued` in `handleViewportChange` is not the issued point.
  - Mutation 1: delete the `onTileRequestIssued` property from App.tsx's session construction.
  - Mutation 2: delete the two `deps.onTileRequestIssued?.(...)` calls in `onBatch` and `onTerminal`, and add one inside the `outcome.issued` loop.
  - Mutation 3: call `endMarkIssued(notAppliedMarkRef.current?.filter ?? filter, ...)` in App.tsx's callback.
- T: kept T's bytes plus the one-line edit, committed as 06477a41. The diff against refs/keep/r86-stop-t is in w-22-t-diff.txt, verbatim:
  `-    await act(async () => first.onTileRequestIssued?.(mocks.requests.at(-1)!));`
  `+    await act(async () => first.onTileRequestIssued?.(mocks.requests.at(-1)! as Filter));`
- Run at T (w-23-at-T.log, rc=1): 1 failed, 12 passed (13).
  - T5 was red, as predicted. Its first failing assertion, verbatim: `AssertionError: the issued tile request ends the not-applied line: expected [ Array(1) ] to deeply equal []`. The received array was `"Recovered, not applied to the map: zone = 'a'"`. The setup assertion that the line stands after the refused look passed.
  - T6 and T7 were green.
- H1: both product files written from refs/keep/r86-stop-h1. The diff against that ref was empty (0 bytes). Committed as 86eec72e.
- At H1:
  - vitest on App.recover, App.reopenNotApplied, residency, streaming and filter (w-24-h1-vitest.log): `Test Files  19 passed (19)`, `Tests  363 passed (363)`, rc=0.
  - tsc --noEmit (w-25-h1-tsc.log): rc=0, no output.
- Mutations, each run against App.recover.test.tsx and then restored. After each restore, `git diff --stat` and porcelain printed nothing.
  - Mutation 1 (w-26-mut1.log, rc=1): T5 red, as expected. `AssertionError: the issued tile request ends the not-applied line: expected [ Array(1) ] to deeply equal []`. 1 failed, 12 passed.
  - Mutation 2 (w-27-mut2.log, rc=1): T6 red, as expected. `AssertionError: no tile was issued: the line stands: expected [] to deeply equal [ Array(1) ]`. 1 failed, 12 passed.
  - Mutation 3 (w-28-mut3.log, rc=1): T7 red, as expected. `AssertionError: a tile request carrying another filter object, equal in value, ends nothing: expected [] to deeply equal [ Array(1) ]`. 1 failed, 12 passed.
  - During restore of mutation 3, one Edit briefly dropped a space. I caught it in `git diff` and fixed it before any commit.
- F2 (w-29-f2.mjs, w-29-f2-out.txt): Old and New taken byte for byte from narrow-read.md item 7. Count 1; surfaceRegistry.ts went from 24696 to 24697 bytes. Committed as H, 771bc279.
- Counts (w-30-numstat.txt, w-31-names.txt, w-32-counts.txt). The numstat is `git diff --numstat f21567224223d8616399c9b3a2d0548c1e33b6f6...HEAD`.
  - Shell product: 474, inside item 7's range of 469 to 496. By file: App.tsx 92, RecoveryOffer.tsx 250, client.ts 24, types.ts 59, surfaceRegistry.ts 15, formatRefusal.ts 8, FilterPanel.tsx 18, candidateArmSession.ts 8.
  - Shell tests: 829, inside the range of 790 to 885. By file: App.recover.test.tsx 533, RecoveryOffer.test.tsx 276, client.test.ts 10, surfaceCompleteness.test.ts 10.
  - `git diff --name-only 16e91a5f... HEAD` lists only App.recover.test.tsx, App.tsx, surfaceRegistry.ts and candidateArmSession.ts, all within item 7's file list.
- Verify scripts at H:
  - verify-cites (w-33-cites.txt): exit 0. Its last line is `verify:cites PASS — every rooted (in-tree) path:line reference across 5109 file(s) resolves. (348 loose reference(s) advised above.)`.
  - verify-quotes (w-34-quotes.txt): the output ends `verify:quotes PASS — 276 checked, 244 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 971 ruling cites resolved, 0 ruling-cite errors.` Caveat: the call passed the 600000 ms timeout and was moved to the background after 180 s. The `echo rc=$?` went to the task output, which I did not open, so I did not read the script's own exit code. The PASS line is the evidence. A script exit code of 0 is the inference, not a reading.
  - verify-test-claims (w-35-testclaims.txt, w-35-rc.txt): rc=0. Its last line is `verify:test-claims PASS — all 1247 claimed test(s) across 340 file(s) exist or are planned, superseded or withdrawn (26 planned, 55 superseded, 17 withdrawn, advisory).`
- Publish: the push went 16e91a5f..771bc279. End state: `git ls-remote` prints 771bc2791d95d81fea1895df8da452a4fa964335, HEAD is the same, and the porcelain is empty.

Pre-gate self-check:
- Cross-module code uses the interface the other side exposes. The seam reads the real `TileViewportStreamManager` `onBatch` and `onTerminal` callbacks, and T5 and T6 run the real session over a mocked kernel boundary.
- Every completion claim points to a log or file listed above.
- No user-facing message changed.
- Each test reaches its intended assertion. T5 at T failed at the end-of-line assertion, after its setup assertion passed, and each mutation failed at the predicted assertion.

Caller grep: `onTileRequestIssued` has its product caller in App.tsx's session construction. The seam was byte-copied from the first worker's H1.

Files read: the reference files in D:/wt-data/recov-f1-1212/ref (SIZES.txt, amendment-86.md, narrow-read.md in part, via sed and grep), w-01-plan.md, my own w files, the two keep commits via git, and parts of App.tsx, candidateArmSession.ts and App.recover.test.tsx in the worktree. I did not read ruling-11.md. I used no `ls` outside the w folder.

Paths needed and not given: none. Departures from the brief:
- I did not read ruling-11.md.
- verify-quotes ran in the background (see the caveat above).
- w-20-sizes.mjs is my own script. The brief named a node script for the check without naming a file, and I left the first worker's w-02 alone.

Off-scope noticed, not done: the verify-cites and verify-quotes output lists many loose or advisory references in drafts and forms (348 loose cites), which belong to main and not to this piece.

REPORT PATH: state/consults/gates/2026-12-12-b2-piece-1c-step-3-recovery-offer-amendment-86-round-worker-report.md

No call was refused.
