# PR 373, its round at de88ad90 (Amendment 18 item 6): the worker's report at the round's end

*Filed by the custodian. The worker (Sonnet, by its agent definition; by the facts script, over both its legs, its first call was at 2026-12-13T17:26:22.414Z and its last at 2026-12-13T17:42:30.791Z, on claude-sonnet-5-5 alone, its calls Bash 52, Read 24, Grep 6, Edit 20, Write 4, SubagentHandback 3; the 26 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it) made the round of Amendment 18 (`state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-23-pr-373-amendment-18-goes-onto-the-form-with-m-a9-taken-and-item-2-b-worded-the-round-starts.md`). It stopped once at step 5 (c), when C-A8's mutation did not compile; that report stands unchanged at `state/consults/gates/2026-12-13-a-second-save-is-announced-round-worker-report.md` (4064 bytes, sha256 481efd76e242501748907bbf358b509cfc63479dc11393df18a797c27c24bd73), where the advisor read it, and ADV-2026-12-13-24 (`state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-24-pr-373-round-the-second-start-of-c-a8s-observation-once-without-the-pretest-build.md`) ruled the stop a harness VOID and ordered the second start, once. This is its report at the end, received before 2026-12-13T17:46:04Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (5978 bytes, sha256 cc16c030fc7a0b6ec77e5b0fbd5c46bbbece3a5261a7ef1e6d28b39ddc671477). The custodian read by git the branch's head on origin, its two commits' parents and the numstat from d8d76864 (1 0 and 39 0 on the two test files). Nothing is changed.*

---

PR 373 ROUND AT de88ad90473571cb99f954f611102bd6623ee11e: C1 05bca4e072943bb0089d7d0f9be1163ebbaabfd9 (the pair), C2 de88ad90... (the records); M-A8 FAILED as predicted; M-A9 FAILED as predicted; C-A8 FAILED as predicted (second start, ADV-2026-12-13-24); cites rc 0; verify rc 0; published — cut/a-second-save-is-announced

Steps (outputs as run):
- 1-2: AM18.md sha256 033e4625...628e, 9648 B. HEAD d8d76864909eac8bc92f9c4d98c0b0ca60d8e818, status empty, remote the same.
- 4: ConditionView.test.tsx run rc=0, "Test Files 1 passed (1) / Tests 21 passed (21)". Typecheck rc=0. C1 05bca4e0..., parent d8d76864..., 1 file, 35 insertions.
- 5(a) M-A8: the key was removed from the session-ended root alone (line 60 of ConditionView.tsx). rc=1, "Tests 1 failed | 20 passed (21)". Failing test: CV-K1 ("CV-K1: in the strip, a condition with a new id and the same display is a new element; the same id raised again keeps its element"). Assertion: `AssertionError: session ended: the held element is gone from the document: expected true to be false // Object.is equality`. No other test failed. Reverted.
- 5(b) M-A9: the key became ``${condition.id}:${condition.occurrences}`` on that root (ConditionView.tsx line 60). rc=1, 1 failed | 20 passed. Failing test: CV-K1. Assertion: `AssertionError: session ended: the same id raised again keeps its element: expected <div class="canvas-session-ended">…(1)</div> to be <div class="canvas-session-ended">…(1)</div> // Object.is equality`. No other test failed. Reverted.
- 5(c) C-A8, first start (the pretest build): the mutation left `routeNewest` unread. `tsc` refused it with `src/conditions/conditions.ts(225,9): error TS6133: 'routeNewest' is declared but its value is never read.`, and npm exited rc=2. Log: r-05c-ca8.log. The advisor ruled this a harness VOID under ADV-2026-12-13-24.
- 5(c) second start: item 2's form ran. The diff, taken before the revert, was conditions.ts line 226: `-  return [...list].sort((a, b) => a.urgency - b.urgency || (a.urgency === 3 ? routeNewest(b) - routeNewest(a) : 0) || a.seq - b.seq);` and `+  return [...list].sort((a, b) => a.urgency - b.urgency || a.seq - b.seq);`. Command: `npm ... run test --ignore-scripts -- src/App.conditions.test.tsx`, log r-05c2-ca8.log. Vitest started. rc=1, "Tests 1 failed | 13 passed (14)". Failing test: "C-A8: after an open of a project that raised a notice, a save's first line is the strip's top, and the reopen notice is listed in Problems after the top row". Assertion: `AssertionError: the save's first line is the top: expected 'The saved view was not a' to be 'The project was saved. (' // Object.is equality`. Only C-A8 failed, so no "Also failed". Reverted, porcelain empty. Item 3's form was not needed.
- 6: both files rc=0, "Test Files 2 passed (2) / Tests 35 passed (35)". C2 de88ad90..., parent 05bca4e0..., 2 files, 5 insertions.
- 6(b) used the ruling's sentence "Run on this file alone and without the pretest build, since the mutation leaves `routeNewest` unread and the type check refuses that."
- 7: verify-cites rc=0, "verify:cites PASS — every rooted (in-tree) path:line reference across 5256 file(s) resolves. (310 loose reference(s) advised above.)"
- 8: verify in the shared hold, log ends rc=0. Summary lines: "Test Files  141 passed (141)", "Tests  1762 passed (1762)". Porcelain empty afterwards.
- 9: `git diff --numstat d8d76864... HEAD` printed `1	0	frontends/shell/src/App.conditions.test.tsx` and `39	0	frontends/shell/src/conditions/ConditionView.test.tsx`, rc=0, nothing else.
- 10: push done in its own call. ls-remote printed `de88ad90473571cb99f954f611102bd6623ee11e	refs/heads/cut/a-second-save-is-announced`, rc=0.

The added lines of C1 and C2, as `git show` printed them (long lines cut at 260 columns in my display only, not in the files):
- C1 added 35 lines inside CV-K1's `it`: the kept half, the `endedRaise` helper, the opened/raise reduce pairs through the real reducer (R then "ds_r2"), and the assertions with the three exact messages plus mine ("session ended: the second raise has the first's id", "…counts two", "…the second open's condition has a new id", "…with the same first display", "…it holds the owner's alert block").
- C2 added in ConditionView.test.tsx the four record lines (RECORDED MUTATION and OBSERVED AT for M-A8, then for M-A9), directly after M-A2's OBSERVED AT line. Each OBSERVED AT carries 05bca4e072943bb0089d7d0f9be1163ebbaabfd9, FAILED, the test name, the AssertionError text as run, and "Reverted after observing."
- C2 added in App.conditions.test.tsx one line under C-A8's 12f326aa line: `OBSERVED AT 05bca4e072943bb0089d7d0f9be1163ebbaabfd9 (2026-12-13): FAILED -- "C-A8: …": AssertionError: the save's first line is the top: expected 'The saved view was not a' to be 'The project was saved. (' // Object.is equality. Run on this file alone and without the pretest build, since the mutation leaves `routeNewest` unread and the type check refuses that. Reverted after observing.`
- The full text is in `git -C D:/wt/a2save show 05bca4e0` and `show de88ad90`.

Four-class self-check:
- Interfaces: the tests use the real `conditionsReducer`, `conditionOn` and ConditionView.
- Evidence: each claim points to a log in D:/wt-data/a2save-round-1213/w/.
- Messages: no user-facing message was added.
- Tests: each new test reached its assertions, and each mutation failed at the predicted one.
- Model: I observe myself as Sonnet 5.5, no override. I received no context handoff and produced none.

Departures:
- 5(c) ran as `npm ... run test --ignore-scripts -- src/App.conditions.test.tsx` to a new log (r-05c2-ca8.log), per ADV-2026-12-13-24 item 2, instead of the brief's command.
- The first 5(c) start was voided, as above.
- The step 7 cite check exceeded the 120 s foreground limit and moved to a background task. It completed with rc=0.
- I made one extra Read of ConditionView.tsx before an edit because the Edit tool required it.

No call was refused.
