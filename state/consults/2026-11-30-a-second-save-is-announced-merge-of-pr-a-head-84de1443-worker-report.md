*Filed by the custodian: the hand-back of the worker's merge of milestone 5's PR A head 84de1443e0a7eff97bfbe8ee2c7dbc064ec680c5 into cut/a-second-save-is-announced at 38e9209db45d9b00063b2801381554d57f330fa7, by A's form's Amendment 9 item 4, ADV-2026-11-29-28 items 4 to 6 and ADV-2026-11-30-01, made in D:/wt/a2save. The worker (claude-sonnet-5-5) was dispatched as logged at 2026-11-30T00:37:38Z and received at 2026-11-30T00:39:57Z (date -u). By the facts script, its records run from 2026-11-30T00:37:24Z to 2026-11-30T00:39:12Z, 30 on claude-sonnet-5-5; its calls: Bash 32, SubagentHandback 1; 16 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 7914 bytes, sha256 facb20048ae15e488fc960f6273597b631cf1e28372a75136ae3ca7b39879373. Its words are the worker's.*

---

MERGE 478d2222b947a9d73a23de238bc3d785ec96ce89 pushed

**Start (step 1).** HEAD was 38e9209d, status was empty, and origin/cut/shell-migration-milestone-5-pr-a was 84de1443.

**Conflicts (step 2).** `git diff --name-only --diff-filter=U` listed MANUAL-WALKTHROUGH.md, e2e/README.md and e2e/conditions.mjs. The conflict markers stood at exactly the six places.
- conditions.mjs: lines 5-9, 16-27, 146-161 and 211-215.
- README.md: 929-933.
- MANUAL-WALKTHROUGH.md: 2086-2090 (row AF3a).

**Resolution.** Every line is made by scripts in D:/wt/a2save-logs/ (resolve1130.mjs, af3a.mjs). No check is added. The message file is D:/wt/a2save-logs/merge-msg.txt.

**The six places, as committed.** The full remerge-diff is saved at D:/wt/a2save-logs/remerge.txt (26390 bytes). Its text below is byte-copied but cut at 700 columns per line to keep this report short, so the long lines are cut. Verbatim, marked:

```text
+// E2E (SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md section 4, C-E2 as Amendments 2, 4, 12 and 26 leave it, with step 1b of A's second-save form): the shipped candidate arm's real-app proof of seam 8, on real WebView2,
 //   1. open the copy; save through `e2eSaveProjectToFolder` into a new folder under the run's TMP: the strip's top is a `.save-notice`, the save notices are exactly (Amendment 26, C-E2-1)
+//      `SAVED_NOTICE` then `MARK_WITHHELD_NOTICE` (each read from `src/project/saveProject.ts` by name, as `project.mjs` reads S18), the first ending with a time in brackets as `HH:MM:SS`, matched by pattern, and S-3 reads 1 (Amendment 26, C-E2-2, over Amendment 4's N-4);
+//   1b. save again once the page's clock has passed into a later second than its reading after step 1: the first line's element is no longer connected, the strip's top `.save-notice` carries the alert role and its text differs from step 1's line, and no `.condition-occurrences` stands;
 //   2. write to the copy (...) and pan (H7): the top is session ended with S-3 at 2 (Amendment 26, C-E2-2);
 //   3. S-3 opens Problems, which lists the top row and the two `.save-notice` rows, SAVED then WITHHELD (Amendment 26, C-E2-2); `.canvas-session-ended` and each `.save-notice` are each once in the DOM;
   const saved = noticeText("SAVED_NOTICE");
   const withheld = noticeText("MARK_WITHHELD_NOTICE");
+  const afterSave = await waitFor("the save notices", () => read(page), (r) => r.saveNotices.some((text) => isSavedLine(text, saved)));
+  record("the save notices are exactly two: a SAVED_NOTICE line with the time in brackets as HH:MM:SS, then MARK_WITHHELD_NOTICE (Amendment 26, C-E2-1)", afterSave.saveNotices.length === 2 && isSavedLine(afterSave.saveNotices[0], saved) && afterSave.saveNotices[1] === withheld, JSON.stringify(afterSave.saveNotices));
   record("S-3 reads 1 more in Problems", afterSave.othersText === MORE_IN_PROBLEMS(1), `the strip's button reads ${JSON.stringify(afterSave.othersText)}`);
+  record("each .save-notice is once in the DOM: exactly two, a saved line equal to step 1b's second line, then MARK_WITHHELD_NOTICE", open.saveNotices.length === 2 && open.saveNotices[0] === afterSecondSave.text && isSavedLine(open.saveNotices[0], saved) && open.saveNotices[1] === withheld, JSON.stringify(open.saveNotices));
```

**Sources and joins for each hand-made line.** Line numbers are at the two heads, and the line numbers inside the merged file are the conflict hunks above.
- Header: 38e9209d's line 5 has "Amendments 2, 4 and 12 ... with step 1b of A's second-save form". 84de1443's line 5 has "Amendments 2, 4, 12 and 26". The join is "2, 4, 12 and 26 ... with step 1b of A's second-save form".
- Step lines: the step 1 line is PR A's (C-E2-1 and C-E2-2) with A's "first ending with a time in brackets as `HH:MM:SS`, matched by pattern". Step 1b is A's line, unchanged. Steps 2 and 3 are PR A's (S-3 at 2, two rows).
- Step 1 read: PR A's `saved` and `withheld` by `noticeText`, joined with A's wait predicate `some(isSavedLine)`. The two lines above the notices check (strip top, alert role) and the S-3 line are PR A's, as they stand.
- Step 1 notices check: PR A's "exactly SAVED then WITHHELD" with A's `isSavedLine` for the first. It checks length 2, the first by `isSavedLine`, and the second equal to `withheld`.
- Step 3 check: A's `saveNotices[0] === afterSecondSave.text && isSavedLine` with PR A's two-notice expectation, the second equal to `withheld`.
- README C-E2 entry: A's step 1 and step 1b words (the time form, the second save) with PR A's step 1 (withheld-mark notice), S-3 at 1 and the step 2, 3 and 4 words (S-3 at 2, two `.save-notice` rows, "save notices ... if any"). A's words stand where PR A states no change; none added.
- AF3a: see below.

**Block hash (step 3).** sha256 of the merged conditions.mjs lines 143-173, from `  // 1b.` to the line before `  // 2. The write`, is bafadedc8a3576d73ba23f4c8a84a3c8ec753927f971a7e128390a3a19f821eb. It equals `git show 38e9209d:...conditions.mjs | sed -n 141,171p | sha256sum` and the brief's value, so the block is unchanged.

**AF3a checks (step 5).**
- The two Olds each stand once in the row at d6c2daf6. Applied, they give A's row at 38e9209d byte for byte (script printed true).
- Old 1 is "the strip shows `The project was saved.`". Old 2 is "and then the line `The project was saved.`". Old 2's New is "and then the saved line".
- Applied to PR A's row at 84de1443, each Old once, ADV-2026-11-30-01 item 2's two sentences each stand once.
- The result's sha256 with LF is a8ae2e5e6b1547f6fafecb847810eb62b201788533ed5060310e1cd49c0d790e, equal to A's Amendment 10 item 2's.
- The row replaced the conflict and nothing else in the file was changed by hand.

**Before the commit (step 6).**
- `git diff --check` was clean after the AF3a script ran. Its earlier complaint was the then-unresolved AF3a markers.
- No conflict marker is left in any file.
- `node --check` gave exit 0 on conditions.mjs and exit 0 on conditions-baseline.mjs.
- No suite was run.

**Commit and push (step 7).**
- `git rev-parse HEAD HEAD^1 HEAD^2` gave 478d2222b947a9d73a23de238bc3d785ec96ce89, 38e9209db45d9b00063b2801381554d57f330fa7 and 84de1443e0a7eff97bfbe8ee2c7dbc064ec680c5.
- The commit used `-s -F` with the brief's subject. The push ran in its own call and was silent (success).
- Status after the push was empty.

**Diff stats (step 8).**
`git diff --stat HEAD^1 HEAD`:
- MANUAL-WALKTHROUGH.md, 4 changed.
- e2e/README.md, 6 changed.
- e2e/conditions-baseline.mjs, 76 changed.
- e2e/conditions.mjs, 52 changed.
- Total: 4 files, 91 insertions, 47 deletions.

`git diff --stat HEAD^2 HEAD`: 15 files, 276 insertions, 55 deletions.
- KNOWN-LIMITATIONS.md
- frontends/shell/MANUAL-WALKTHROUGH.md
- e2e/README.md, e2e/colour-refill.mjs, e2e/conditions.mjs
- src/App.conditions.test.tsx, src/App.save.test.tsx, src/App.tsx
- src/canvas/WorkingCanvas.test.ts, src/canvas/WorkingCanvas.tsx
- src/conditions/ConditionView.test.tsx, src/conditions/ConditionView.tsx
- src/project/saveProject.test.ts, src/project/saveProject.ts
- src/residency/candidateArmSession.ts

**Departures.**
- The commit's Signed-off-by trailer was added by `-s`. I typed none.
- I ran `git add` on the three resolved files, as the merge needs.
- The remerge-diff in this report is cut at 700 columns per line. The full file is D:/wt/a2save-logs/remerge.txt.

**Pre-gate self-check.**
- Cross-module interfaces: none touched. Each conflict was resolved from the two sources' own lines.
- Completion claims: each one names its check above (the block hash, the AF3a hash, the byte-equality script, `node --check`).
- Messages: no user-facing message was changed beyond the two sources' own words.
- Required tests: none required. No suite was run, by the brief.

**Model.** I ran as Sonnet 5.5, with no override and no context handoff.

Final state: HEAD 478d2222, pushed to origin/cut/a-second-save-is-announced, `git status --porcelain` empty.
