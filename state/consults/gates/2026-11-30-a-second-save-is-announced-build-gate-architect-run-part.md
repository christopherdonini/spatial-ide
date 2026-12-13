*Filed by the custodian: the hand-back of the architect's build gate of A (cut/a-second-save-is-announced), its run part, at 478d2222b947a9d73a23de238bc3d785ec96ce89 (the form's Amendment 6 item 3; Amendment 13 item 5), read with main's records at 441482fd9fc361a8051c7103a6e0cfb9a6b910df in D:/wt/read-1130d. The architect was dispatched as logged at 2026-11-30T03:35:23Z and received at 2026-11-30T03:44:49Z (date -u). By the facts script, its records run from 2026-11-30T03:35:17Z to 2026-11-30T03:40:37Z, 68 on claude-opus-5-5; its calls: Grep 22, Read 50, Glob 10, SubagentHandback 1; none of its calls names the main checkout. The two run parts' words for §7 differed, and went to the advisor before filing (ADV-2026-11-27-10 item 2); ADV-2026-11-30-09 (`state/directives/2026-11-30-advisor-ruling-adv-2026-11-30-09-as-section-7-is-283-of-280-class-8-recorded-late-both-run-parts-filed-as-they-are.md`) files both as they are. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 16018 bytes, sha256 d6705ccb67cd8d1b3d210f1a7441d69343e21672e9c2ca85748bdd9513907e41. Its words are the architect's.*

---

RUN PART: A at 478d2222 (architect): PASS WITH NOTES; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 0 — cut/a-second-save-is-announced @ 478d2222b947a9d73a23de238bc3d785ec96ce89

I read the code in D:/wt/a2save at 478d2222. Every file I read there matched the merge's content as the narrow read gives it, and I saw no applied mutation. The records, rulings and docs I read in D:/wt/read-1130d at main 441482fd9fc361a8051c7103a6e0cfb9a6b910df. The logs I read are ea-13, ep-05, ep-05-rc and su-03 in D:/wt/a2save-logs. I read Amendment 13 first, then back to Amendment 6, then the body. I ran nothing. None of the code commits is on main, so every code line below is cited in words with its commit and no hash. Everything is paraphrase unless it is marked verbatim. Rulings are cited by id and item; they are the advisor's words, not the human's.

## 1. The correction, 38e9209d over dab4e9d3

Each place, against Amendment 7 and ADV-2026-11-27-20. I read each one at 478d2222. The merge took or joined each place, and the narrow read's checks 3 and 4 show each correction byte survived.

- **Item 1, F1, class 9 in Amendment 7 item 2 (my F1).** It is carried. Step 3's check that each `.save-notice` is once in the DOM (conditions.mjs line 191 at 478d2222) now requires the first notice to equal step 1b's second line **and** to pass `isSavedLine(…, saved)`. At the merge that half is joined with PR A's exactly-two, and the second notice must be `withheld`. The class 9 entry came in Amendment 7, before the code in Amendment 8, so the order holds. E-A1's block is untouched (section 5 below).
- **Item 3, the wait (my D2, which the ruling settles in the reviewer's words).** It is carried in both places.
  - Header line 14 and the README C-E2 entry (README line 929 at 478d2222) each hold the ruled New text once.
  - Clause check against the code:
    - "its reading after step 1" is `clockAtFirstReading`, read at line 147, after step 1's records at lines 138-141;
    - "passed into a later second" is lines 148-149 (`now >= nextWholeSecond`);
    - "saves again" is line 152.
  - Lines 144 and 149 still read "whole second past". They are inside the frozen block, and Amendment 7 item 4 reads them as the wait the two New texts describe.
- **Item 4, the M-A3 OBSERVED lines (the reviewer's D2).** It is carried once in each file: saveProject.test.ts line 172 and App.conditions.test.tsx line 524 at 478d2222. The second operand now repeats the elided text and no longer paraphrases it.
- **Item 2, SP-T1's name (D1).** It is recorded by Amendment 7 item 3 as class 2, with no rename. The test at saveProject.test.ts line 175 carries the name that Amendment 7 item 3 gives.
- **Which changed lines are code.** One. Step 3's check (line 188 at 38e9209d) is e2e driver code: an assertion inside `record(...)`. It is test code, not product code, and the ruling covers it as class 9. The other four lines are a comment (header line 14), a doc line (the README) and two comments (the OBSERVED lines).
- **Answers of my read part that change.** Two, and both close:
  - §8 item 8 was "Breached (F1)" and now holds;
  - "E-A1 at P, run after F1's correction: green" is now borne out (section 4).
  - D1 is closed by Amendment 7 item 3. My D2 words were superseded by the ruling and applied as ruled.
  - No other answer changes. No product line changed in the correction: saveProject.ts, ConditionView.tsx and App.tsx are the same blobs at dab4e9d3, 38e9209d and 478d2222 (the narrow read's check 2: the 11 files the merge took over the second parent are each A's blob).

## 2. §9's architect line at 478d2222

- **ADR-018's vocabulary.** Holds.
  - No duration, elapsed time, progress figure or "acknowledged" stands in A's lines.
  - The waits are declared harness bounds on readiness, not timings (conditions.mjs lines 21, 144 and 154 at 478d2222).
  - The time of day is a clock reading (§1; saveProject.ts lines 17-19).
  - PR A's lines from the merge add none (the header, the `finally` at lines 243-256, and the render-trace file name, which is a file name and not a timing).
- **The seam rule.** Holds.
  - **A-A1** goes through the real App and its `e2eSaveProjectToFolder` hook. App.tsx is unchanged by A (§8 item 4 below).
  - **E-A1** goes through the real app. It failed at T and passed at P from the same block bytes.
  - **The driver-to-source seam (§2.6).** It now goes through PR A's `noticeText` (line 80), which reads the export by name and throws `Void` when the export is missing (line 83). That is the VOID pattern §2.6 names, so the merge leaves the answer unchanged. `noticeText` is PR A's and is gated in PR A's form.
  - **The caller rule.** `saveTimeText` (saveProject.ts line 47) has a product caller, `timed` (line 49).
- **§1's claims.** Each holds, with evidence:
  - **A new element with the alert role at each save:** both roots carry `key={condition.id}` (ConditionView.tsx lines 60 and 63). Shown by CV-K1, by A-A1, and by E-A1 at P (connected: false, role "alert").
  - **The time on the four first lines:** `timed` wraps the four outcomes (saveProject.ts lines 108, 115, 123 and 131), and the cancel still returns `[]` (line 117). Shown by SP-T1, SP-T2 and the existing-test changes of §4, all green in 1673 tests at 478d2222. At P the two saves showed 03:57:49 and 03:57:50.
  - **No S-5 line and no occurrence count:** App.conditions.test.tsx lines 518 (C-A6) and 551 (A-A1), and E-A1's third check at P.
  - **The may-not claims:** none is made. The bound is stated only in the negative (saveProject.ts line 19), and the README says the suite does not check what a screen reader announces.
- **§8, item by item.**
  1. Holds. A's own first-parent diff is the nine paths. The merge's first-parent files (Amendment 11 item 2) are PR A's: `conditions-baseline.mjs` is PR A's blob as git took it, and the other three are the six places.
  2. Holds. Nothing under protocol/, kernel/, engine/ or src-tauri/, and none of conditions.ts, ProblemsTab.tsx or StudioLayout.tsx.
  3. Holds. C-A6's no-occurrence assertion stands (App.conditions.test.tsx line 518).
  4. Holds. A changes no line of App.tsx. Its App.tsx is the base's, with PR 365's change in it.
  5. Holds. The saver is unchanged since the reviewer's byte check. AD1 and AE2 are A's, and AF3a is the joined row of ADV-2026-11-30-01 item 2 (the narrow read's checks 5 and 6). Row AF2 is PR A's.
  6. Holds.
  7. Holds.
  8. Holds now (section 1). Step 1's notices check (line 140) is PR A's exactly-two with A's `isSavedLine`. It is stricter than either source alone.
  9. Holds. The e2e matches the time by pattern only (line 87), and the OBSERVED lines elide the time.
  10. Holds, by the reviewer's read part, its item 4.
  11. Holds. Nothing is merged into main.
  12. Holds. App starts came only after GO-AP and a free port (the P report). The E-A1 block's sha256 is equal at 478d2222 (Amendment 11 item 3; the narrow read's check 4). The block runs from line 143 to line 173 at 478d2222, and both anchors stand once.
- **Lines that came in by the merge** do not change any answer above. The lines that are PR A's are gated in PR A's form:
  - `noticeText`;
  - step 1's read of `saved` and `withheld`;
  - the S-3 lines;
  - the Problems rows check (line 189);
  - step 2's count;
  - the `finally`;
  - `conditions-baseline.mjs`;
  - AF2;
  - PR A's halves of the header and the README.

## 3. The posture (ADV-2026-11-29-06)

- **(a) docs/09, read whole: changes nothing.**
  - A's paths are the nine. The merge's first-parent paths are four, none under src-tauri/ (Amendment 5 item 4; Amendment 11 item 2).
  - Nothing touches a grant, the network, credentials, logging or attribution, the listening sockets, predicate admission or telemetry.
  - The new text is a local clock reading shown on screen (saveProject.ts lines 47-49). It is not written or sent anywhere.
- **(b) ADR-019 and ADR-020: changes nothing.**
  - There is no edit under engine/, kernel/, protocol/ or src-tauri/ (§8 item 2).
  - The data plane's token and origin are untouched.
  - The e2e uses the existing dev origin, localhost:5180, and CDP 9223, as before.
- **(c) What the page is allowed to call: changes nothing.**
  - No file under src-tauri/ or capabilities/ changes.
  - The saver calls only `deps.pickFolder` and `deps.save` (saveProject.ts lines 113 and 120), which are the existing picker binding and `save_project`.
  - `e2eSaveProjectToFolder` is the existing hook, and App.tsx is unchanged by A.

## 4. The runs

- **The run at T stands as A's red run, as Amendment 9 reads it.**
  - The report's check lines (lines 38-52) match ea-13 line for line, with the PASS/FAIL marks as the report gives them.
  - E-A1 failed at not-connected (connected: true) and at differs (the same words both times), and its third check passed.
  - The five other FAILs are C-E2's own N-4 checks at T, which ADV-2026-11-29-27 items 1 and 2 rule as I5 and class 2.
  - There was one start with checks. The first dispatch's end at the attach wait is ruled not run (ADV-2026-11-29-27 item 7).
- **The run at P, green, bears out §1.**
  - ep-05 holds 15 PASS lines, no FAIL, the line `==== 15/15 PASS ====` (verbatim), and rc=0 (ep-05-rc).
  - E-A1 passed: the held element is not connected, the top carries role alert, the lines differ (03:57:49, then 03:57:50), and no occurrences stand.
  - Step 3's record line, which Amendment 7 item 6 asks the run part to read, passed with the second save's line as the first `.save-notice`, a saved line, then the withheld notice. That closes F1's point by evidence: the second save was a confirmed save, because `timed(SAVED_NOTICE)` is built only after `deps.save` resolves (saveProject.ts line 123).
  - **Why the change from red to green is A's.** Between T and 478d2222 the only product difference is A's commit P. PR A's 84de1443 brings in only the four non-product files, and the block bytes are equal. So the change from red to green is A's change. That is H0 at T and H1 at P.
- **docs/01 principle 7 (never block the canvas).**
  - A adds one synchronous `new Date()` and a fixed-width format per save. It changes nothing in the save's flow (App.tsx is unchanged, and so is the in-flight drop).
  - At P the page answered the strip reads after the second save, then the pan and the click on Problems.
  - That is consistent with the rule, but it is not a measurement, and the piece claims none (§1; §6).
- **The suites that start no app,** read under ADV-2026-11-30-05 item 2. No §1 claim is left without evidence.
  - §1's claims rest on the shell's vitest (1673 passed), the typecheck and E-A1 at P.
  - The engine red is one cancel test. su-03 line 223 shows the panic at engine cancel.rs:396:14. A changes nothing under engine/, and the test is held by the PLAN node `engine-cancel-test-interrupt-reaches-prepare` (on main, proposed, engine lane).
  - kernel, skp, fmt, clippy, the verifiers and `node --test` are green.
  - `npm ci` was not re-run because no lockfile changed between 38e9209d and 478d2222. That is equivalent, and not a finding.
- **The testers' notes** change nothing that either run shows.
  - **The warm-up and warm start (first dispatch).** They produced no check. The second dispatch and the run at P each started once.
  - **Each run served its own commit's page.** At T the line carried no time, which is T's code. At P it carried the time, which only A's saveProject.ts builds. Before P, no listener stood on 5180 or 9223, and the suite refuses an app that is already listening (conditions.mjs lines 232-235).
  - **The fixture.** Its sha256 was unchanged in both runs.
  - **The temp folders.** T's folders are kept (refuter (1) of Amendment 9 item 2 is still readable). P removed its own two folders after its green, which ADV-2026-11-30-05 item 1 allows.

## 5. Amendment 9's judgments at 478d2222

1. **(a)** Stands. Nothing at the merge changes the result at T.
2. **(b)** Stands, and the run at P corroborates it from the same block bytes. Refuter (2) is not met (item 7), and refuter (3) is not met (report line 40). Refuter (1) is unread and not needed.
3. **Item 3** stands. At P the second save line is 03:57:50 and the watcher's warn comes at 1796007470241 ms (the P report). That is consistent with the write coming after E-A1's reads.
4. **(c)** Stands as carried out:
   - the merge of the words commit's head, at the six places only, with no check added (the narrow read, 0 findings);
   - PR A's rows check `includes(saved)` passed with A's time (ep-05 line 15), as predicted;
   - A's wait predicate, `some(isSavedLine)` at line 137, took the place of the `includes` that would have ended VOID;
   - the suites with no app read as met (ADV-2026-11-30-05 item 2);
   - every C-E2 check green at P, as predicted.
   - Its "to the advisor" condition did not fire. PR A's C-E2 was 12 of 12 at 4caf319d, and 84de1443 differs from it by one comment line in conditions.mjs (the narrow read's check 3). The second notice at P is still MARK_WITHHELD_NOTICE, so the S3 node has changed nothing yet.
   - Its §7 judgment is still owed in the closing amendment (note N1).
5. **(d)** Stands.
   - The block's hash is equal at the merge.
   - Every name the block reads stands at 478d2222: `afterSave` 137, `folder` 131, `WAIT_TIMEOUT_MS` 42, `sleep` 50, `Void` 52, `record` 54 and `waitFor` 59.
   - The "if it does not equal" branch was not taken.
6. **The order** was followed: Amendment 9, PR A's rows, the words commit and its statement (Amendment 10 item 5), the merge, the narrow read, the suites with no app, the run at P, then the run parts.
7. **Item 7** stands. The temp-folder hold is now discharged, because the run at P is reported.

## 6. Verdict: PASS WITH NOTES; findings 0

Correctness: none. Evidence: none. Documentation: none.

**Notes** (each changes no code; each is owed by a ruling already made):
- **N1, for the closing amendment** (Amendment 9 item 4, §7 judgment): two things.
  - §7's count at 478d2222 by its first-parent command, `git log --first-parent --no-merges --numstat f64fac32..478d2222` over the seven paths. It is predicted 267 of 280 with no class 8.
  - The merge's hand-made lines, named by `git show --remerge-diff 478d2222 -- frontends/shell/e2e/conditions.mjs frontends/shell/e2e/README.md` (the narrow read lists the hunks).
- **N2, for the closing amendment** (Amendment 13 item 4): the engine suite as it ended, 490 passed and 1 failed, with the node `engine-cancel-test-interrupt-reaches-prepare`.
- **N3, round 25 item 2, named and not a finding.** The E-A1 block sha256 at the branch commits (Amendments 8 item 3, 9 and 11 item 3) is not a class-3 test-text pin. It is the frozen-text equality check that ADV-2026-11-29-27 item 5 (d) and ADV-2026-11-29-28 item 5 order. Its commit is named and it carries no `path:line` token. If a lasting pin is wanted, it follows on main after the merge, by the template's round 25 item 2 (d) route.
- **N4, for the custodian.** The raw logs in D:/wt/a2save-logs (ea-13, ep-05) carry the unmasked profile path. Mask them before anything from them is filed.

Other round 25 item 2 checks:
- There is no §7 overrun.
- F1's class 9 was declared in Amendment 7 before its code in Amendment 8.
- No record I read calls a `verify-mutation` run an observation (the correction report reads that it found a recorded mutation).
- This is a full form, so no five-line dispatch applies.

No decision gap, so there is no ADR skeleton.

Paths read:
- D:/wt/a2save/frontends/shell/e2e/conditions.mjs
- D:/wt/a2save/frontends/shell/e2e/README.md
- D:/wt/a2save/frontends/shell/src/project/saveProject.ts
- D:/wt/a2save/frontends/shell/src/conditions/ConditionView.tsx
- D:/wt/a2save/frontends/shell/MANUAL-WALKTHROUGH.md
- D:/wt/read-1130d/governance/forms/frontends/A-SECOND-SAVE-IS-ANNOUNCED-PREREGISTRATION.md
- D:/wt/a2save-logs/ep-05-conditions-P.log
- D:/wt/a2save-logs/ea-13-conditions-T.log
- D:/wt/a2save-logs/su-03-cargo-engine.log
