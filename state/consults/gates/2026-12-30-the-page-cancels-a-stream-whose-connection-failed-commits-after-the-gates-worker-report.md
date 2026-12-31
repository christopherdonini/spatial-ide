THE COMMITS AFTER THE GATES at 6196fc02f: the note equal by script yes; 20 of 20 green yes; P6 (iii) red as named yes; lines 678 of 800, product 48 of 70, files 12 of 12; checks typecheck 0, vitest 0, verify:adr-index 0, verify-cites 0, verify-test-claims 0, diff --check 0, floor 0 and 0.

D:/wt/pa-build-1222, porcelain empty, not published. Logs and scripts are in D:/wt-data/cp-build-1230/after-gates. The order and the ruling matched their sizes and hashes.

**The three commits**
1. edf9a1812 `docs: ADR-019: the note goes out, to be appended again with an exact last sentence`. ADR-019 was then blob 59d63c2d2c651d706bba3a8d3ad4d5ef61343458, the same as at the base, and it was the only file changed (0 added, 2 removed).
2. 8dd27f6bc `docs: ADR-019: a note on Decision 5, an unredeemed ticket goes only at a call`. By the Edit tool; 2 lines added.
3. 6196fc02f `test: shell: the cancel of a rejected first attach is not awaited; ...`. failedConnection.test.ts 3 added (one comment line, the never-settling cancel in each P6 test); e2e/README.md and failed-connection.mjs one line changed each (F2's words); kernel skp.rs one line changed.

**The note's script** (compare-adr019.py)
`HEAD equals the working file: True`
`nothing above the note differs from the base: True`
`old note 678 bytes; kept up to its last sentence 516; fence sentence 233; expected 750; found 750`
`equal by bytes: True`

**Mutation P6 (iii)**, changed line: `await skpCancel(stream).catch((cancelErr) => logRejectedUntiledCancel(stream, cancelErr));` in the place of `void ...`. 2 failed, 5 passed (P1 to P5). Failing lines:
`FAIL  |rest| src/streaming/failedConnection.test.ts > a first look whose attach is rejected > P6: before any plan: one cancel, and the same error thrown`
`Error: Test timed out in 5000ms.`
`FAIL  |rest| src/streaming/failedConnection.test.ts > a first look whose attach is rejected > P6, the guard: after a plan has run: one cancel, before any request for the unplaced rows, and the same error thrown`
`Error: Test timed out in 5000ms.`
Taken back by `git checkout`; porcelain empty.

**Other checks.** Three test files: 3 passed, 20 tests passed. 8 sign-off lines over 8 commits. `git diff 63967e76f HEAD -- kernel` is one changed line, the comment: "`tickets.mint`'s own sweep — the only other place a `Pending` ticket's expiry is noticed." became "`tickets.mint`'s own sweep." No product line changed.

**Departures**
- Each commit message has the session's Claude-Session line above the Co-Authored-By line, which stays last as written by me.
- The floor check was not my very first command: I had already checked the size and hash of the order's folder and read its files.

**Not done.** No publishing, hold, build, app, cargo (so no `cargo fmt --check` at this head) or whole suite. The other 14 mutations were not run again at this head. I did not touch the two plan nodes, the amendment or the pull request.

REPORT PATH: state/consults/gates/2026-12-30-the-page-cancels-a-stream-whose-connection-failed-commits-after-the-gates-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
