PR 373 ROUND STOPPED AT STEP 5(c): C1 05bca4e072943bb0089d7d0f9be1163ebbaabfd9 (the pair, committed locally, NOT published); M-A8 FAILED as predicted; M-A9 FAILED as predicted; C-A8 FINDING (no test ran: the mutation did not compile); no C2; cites not run; verify not run; nothing published.

Steps 1-2: AM18.md sha256 033e4625...628e, 9648 B, as listed. HEAD d8d76864909eac8bc92f9c4d98c0b0ca60d8e818; status empty; the remote branch is the same commit.

Step 4 (C1):
- I added 35 lines to ConditionView.test.tsx, inside CV-K1's `it`, after the new-element half's last assertion. The kept half uses `conditionOn("session-ended",1)` and `conditionOn("session-ended",2)` and asserts id equality and occurrences 2. The new-element half uses the real reducer: opened R, raise, then opened "ds_r2" and the same raise.
- It asserts the ids differ and the first displays are equal. It then asserts "session ended: the held element is gone from the document", "session ended: the strip holds another element" and `querySelector('[role="alert"]')` not null.
- The three required messages are exact. My other messages begin "session ended: ".
- ConditionView.test.tsx run: rc=0, "Test Files 1 passed (1) / Tests 21 passed (21)". Typecheck: rc=0.
- `git show --stat` printed 05bca4e0..., parent d8d76864909eac8bc92f9c4d98c0b0ca60d8e818, ConditionView.test.tsx alone, 35 insertions.

Step 5(a), M-A8 (the key removed from the session-ended root):
- Diff, taken before the revert: ConditionView.tsx line 60, `-    return <div key={condition.id} className="canvas-session-ended">{...}</div>;` and `+    return <div className="canvas-session-ended">{...}</div>;`.
- Log: r-05a-ma8.log, rc=1, "Tests 1 failed | 20 passed (21)". Failing test: "CV-K1: in the strip, a condition with a new id and the same display is a new element; the same id raised again keeps its element".
- Assertion text as run: `AssertionError: session ended: the held element is gone from the document: expected true to be false // Object.is equality`. No other test failed.
- Reverted by `git checkout`; status empty.

Step 5(b), M-A9:
- Diff: line 60, `key={condition.id}` became ``key={`${condition.id}:${condition.occurrences}`}``.
- Log: r-05b-ma9.log, rc=1, "Tests 1 failed | 20 passed (21)". The failing test is the same CV-K1.
- Assertion text as run: `AssertionError: session ended: the same id raised again keeps its element: expected <div class="canvas-session-ended">…(1)</div> to be <div class="canvas-session-ended">…(1)</div> // Object.is equality`. No other test failed.
- Reverted; status empty.

Step 5(c), C-A8's mutation (FINDING):
- I changed `ordered` in conditions.ts line 226 to `.sort((a, b) => a.urgency - b.urgency || a.seq - b.seq)`, dropping the urgency-3 route clause. The diff is that one line.
- The test command's `pretest` runs `npm run build`, which runs `tsc --noEmit`. The build failed: `src/conditions/conditions.ts(225,9): error TS6133: 'routeNewest' is declared but its value is never read.` npm exited rc=2 and vitest never started. This is r-05c-ca8.log.
- The tree is reverted and `git status --porcelain` is empty. No test failed, so C-A8 has no observation.
- A fix needs a different mutation that keeps `routeNewest` read, for example by retaining a dead use of it. That is a second start of the step and a choice about the mutation's form, so I stopped for the advisor under ADV-2026-12-13-23 item 6. I did not retry.

State left:
- Local branch cut/a-second-save-is-announced is at C1 05bca4e0..., one commit ahead of the remote d8d76864.
- The tree is clean.
- msg-1.txt is in D:/wt-data/a2save-round-1213/w/.
- Logs r-04-cv, r-04-tsc, r-05a-ma8, r-05b-ma9 and r-05c-ca8 are in the same folder.
- Steps 6 to 10 were not run. The M-A8 and M-A9 observations remain valid at C1.

Departures: I stopped at step 5(c) because the mutation did not compile, as above. I also made one extra `Read` of ConditionView.tsx before the first edit because the Edit tool required it. The harness's "file changed on disk" notices were my own reverts.

No call was refused.
