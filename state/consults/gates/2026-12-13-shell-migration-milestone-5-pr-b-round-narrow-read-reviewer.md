# Milestone 5's PR B, its correction round at 7639ca19: the reviewer's one narrow read

*Filed by the custodian. The report of the reviewer (Opus, by its agent definition), the one narrow read of PR B at its correction round's head 7639ca19 (ADV-2026-12-13-10 item 6, step 5; ADV-2026-12-13-11 item 7; ADV-2026-12-13-12; ADV-2026-12-13-14; ADV-2026-12-13-16); by the facts script its first call was at 2026-12-13T11:04:40.677Z and its last at 2026-12-13T11:19:33.912Z, on claude-opus-5-5 alone, its calls Bash 162, Read 8, SubagentHandback 1; the 81 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-13T11:21:41Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (25803 bytes, sha256 f6820a94d83c5b485a095994d61359cfae26819da139dcfcca584eb733b76b2d). Nothing is changed. Its row in `state/gate-log.json` is the row for node `shell-migration-milestone-5`, gate reviewer, attempt 7, date 2026-12-13 (row 1106).*

---

M5B ROUND AT 7639ca19, REVIEWER: PASS WITH NOTES; main-in as ruled yes; handleCancelScan whole yes; eight files whole yes; dated line as the report yes; W and X change no assertion yes; round as Amendment 52 yes; item 83 bytes and truth yes; unit mutations as recorded yes; e2e mutations as predicted 6 of 6; strings unchanged yes; posture: (a) changes nothing, (b) changes nothing, (c) changes nothing; package.json yes; findings 3 — cut/shell-migration-milestone-5-pr-b @ 7639ca193cdc909da6c5c4ac87fd9c4580b202a9

All three findings are Documentation. None is Correctness or Evidence, so none blocks the merge. Each must be fixed before the merge.

**Entry checks.**
- The read worktree's HEAD prints R, and its status prints nothing.
- ls-remote prints R for refs/heads/cut/shell-migration-milestone-5-pr-b.
- All 13 files in SIZES.txt match their size and sha256 (n-01-sizes.mjs, n-02-sizes.out, exit 0).
- The commits, taken from `git log S..R`:
  - H = 3e1748ab78390b0b3f6853f63fd47cd79edfb6e4
  - D = fd4f7fb96f53c6442a0a5928453b40b2b14cedc7
  - W = e145868b413faf2e3617775ff30e6ac93abe6600
  - X = 4e10e64d0b94a9249e67c5415cec7976129eb554
  - A = efa578b907426e0cea6cadac7bdf1c5f906fa9e1
  - E = 84f7b6e7b77b85b0ddc6ca5b53a3025ec1bf8ee7
  - C = R = 7639ca193cdc909da6c5c4ac87fd9c4580b202a9

## 1. The main-in H (ADV-2026-12-13-10 items 1 and 2)

**The two resolved files.**
- I recomputed the trial merge myself (`git merge-tree --write-tree` S M). It gives tree 7001dbb4 and conflicts in KNOWN-LIMITATIONS.md and frontends/shell/e2e/README.md alone.
- H's parents are S and M. H's tree differs from T in those two files alone (n-07-mt.txt, n-08-hvt.txt).
- KNOWN-LIMITATIONS at H, sha256 6928b597, is exactly M's file with S's items 81 to 83 inserted before item 86:
  - items 79, 80, 86 and 87 equal M's blocks;
  - items 81, 82 and 83 equal S's blocks;
  - everything before item 79 equals M's text;
  - item 84 is absent, and 85 stands once, where main has it (n-09-kl.mjs, n-10-kl.out, n-11-readme.mjs, n-12-readme.out).
- The README at H, sha256 a11a4760, is M's file whole, then one blank line, then S's Jobs entry byte for byte (n-12).

**out-check.txt, each ok line:**
- yes: X given.
- yes: the origin branch at X. That was true then; origin is now at R, which descends from X.
- yes: X on W on D on H.
- yes: H's parents are S and M.
- yes: the merge base is 260d81f1.
- yes: H's KNOWN-LIMITATIONS is 6928b597.
- yes: H's README is a11a4760.
- yes: H differs from T in the two resolved files alone.
- yes: D's numstat is 2 0, on App.lateResult.test.tsx alone.
- yes: D's file has sha256 74905ec4… (recomputed, n-39).
- yes: W's numstat is 1 0.
- yes: W inserts its one line after the `"activity.table": null` line.
- yes: X's numstat is 3 3.
- yes: X's lines 308, 322 and 325 each go from Old to New as in the fence of ADV-2026-12-13-11, and nothing else changes. The Old lines match at W and the New lines at X; 3 lines differ (n-39).
- yes: StudioLayout.test.tsx names `"activity.jobs"` once.
- yes: StudioLayout.words.test.tsx names `"activity.jobs"` once.
- yes: those two files are the only ones that list the slots.
- yes: KNOWN-LIMITATIONS at X has items 79, 80, 81, 82, 83, 86 and 87, with 84 absent and 85 once.
- yes: the README at X holds the Jobs entry once, as its last entry.
- yes: every path X changes against M is a branch path or one of the two item 3 and item 4 files. There are 21 paths; the only two not in B..S are App.lateResult.test.tsx and StudioLayout.words.test.tsx.
- yes: package.json.

**`handleCancelScan` at R holds every line of main's Cancel: yes.**
- main's `onCancel` body on the FilterPanel at M has 68 lines, and it equals the base's body.
- `handleCancelScan` at R holds the same 68 lines, in the same order and with the same content after trimming. No line is missing or added.
- FilterPanel's `onCancel` at R is `handleCancelScan` (n-17-cancel.mjs, n-18-cancel.out).

**The Jobs tab reads true beside what main brought since B: yes.**
- `exportJobs` is written in exactly the two places that `exportRunsRef` is: where `handleExportRunning` adds a run, and in `ended`.
- On main the run is reported from `runExport` before the export command answers, with the Save picker inside that command. So the row stands from the click onward, and a Cancel pressed during the picker answers false and shows S-11. The README's "What it proves not" names that case.
- The recovery offer's open:
  - Both RecoveryOffer instances take `confirmOpen`, so a Recover meets the same ask while a run stands.
  - A Recover that opens calls `handleAdmitted`, which resets the scan the same way any open does.
  - The arm that applies a project's record (`next === null`) carries `check: null` (`admitRecovered` in RecoveryOffer.tsx), so it raises no notice.
- `answerOpenAsk` calls each run's `cancel` directly, which is item 82's case.

**The eight files** (n-15-eight.mjs, n-16-eight.out). For each of the eight, I compared multisets of changed lines: B to S against M to the head, and B to M against S to the head.
- At H, each side's change stands whole in all eight.
- At R, five files are unchanged from H, and each side stands whole: package.json, App.table.test.tsx, App.tsx, surfaceRegistry.ts, StudioLayout.test.tsx, contributions.ts and styles.css. (In App.tsx the round changes no line.)
- MANUAL-WALKTHROUGH.md at R: main's side stands whole. The round changes line 2119 and line 2139 under Amendment 52 item 11:
  - line 2119 is a base line, the Part AF heading;
  - line 2139 is the branch's own line.
  - Neither is a line main changed (n-36, n-37).
- The other side, frontends/shell/e2e/README.md and KNOWN-LIMITATIONS.md, is outside the eight and is covered above. At R only the branch's own lines change there: README lines 997 and 999, and KNOWN-LIMITATIONS lines 606, 609 and 610. None of them is on M or on B.
- Item 2 of ADV-2026-12-13-10 names seven files. I read eight, as the brief lists them.

## 2. The dated line D: as the report, yes

These checks are against state/consults/gates/2026-12-10-shell-migration-milestone-5-pr-a-the-late-completed-observation-at-3f4cbcff-tester-report.md, read at N (n-13-dwx.txt, n-14-late.md).
- **Head:** 3f4cbcff5d051a543b6e463878a1f9a8236f5103 in full. It matches the report.
- **Guard removed:** the line says the guard alone was removed in `onDeliveryCompleted`, at App.tsx line 1990 at that head. This matches the report's patch. At that head, line 1990 is `if (admitted.dataset !== admittedDatasetRef.current) return;`.
- **Line numbers and assertion:** line 739 at that head. At 3f4cbcff that line is the `.filter-cancel` not-null expectation; the line's paraphrase "the assertion that Cancel is shown" fits it.
- **Printed bytes:** `AssertionError: expected null not to be null`. They match the report's first failing line.
- **Date and placement:** the date is 2026-12-10, and the run's start was 07:13:55Z. The line is a comment only, placed directly under the observed line of 2026-09-23.

## 3. The slot line W and the three lines X

- W adds the one line `"activity.jobs": null,` after `"activity.table": null,` in StudioLayout.words.test.tsx, and nothing else.
- X changes only the arguments of three `end(...)` calls.
- Neither commit changes any `expect` line or any `it(` name (n-13).

## 4. The round against Amendment 52

**Each change in its file, and nothing else.** The round touches exactly item 15's eight paths, and no other (n-22-round.diff).
- **App.jobs.test.tsx:**
  - E-4 in J-A2's second case: the first press expects one 1 and two 0; after `one` ends, the press on the surviving row expects two 1 and one 1.
  - The third case, as item 3 describes it.
  - The import gains `NO_JOBS_TEXT`, which the third case needs.
  - The recorded and observed lines.
- **conditions.test.ts:** C-U2c, inside C-U2's describe block. Its recorded line says the mutation "changes TWO conditions" and gives both reasons (-12 item 5).
- **Product code:** no executable line changes.
  - conditions.ts line 217 equals item 12's New byte for byte.
  - jobs.ts line 50 equals the New of the draft's finding 4 byte for byte, with the span's leading space kept (n-26, n-41).
  - Both lines are doc-comment lines.

**jobs.mjs** (read whole, n-30):
- **Steps 1 to 14 of J-E2 are as item 7 gives them:**
  - step 2 waits for the hooks and is VOID when one is missing;
  - step 3 opens `.publish-disclosure` and waits for `button.publish-open` to be enabled;
  - step 4 is VOID unless `status === "summary"`;
  - step 5 calls the hook without awaiting it, in the hook's real order of arguments, (destination, digest, scope);
  - step 6 calls `showJobs`;
  - step 7 waits for `button.publish-preparing-cancel` or the outcome, with a VOID on each branch;
  - step 8 records E-1 on that reading;
  - steps 9 and 12 count `.console-entry-class-b` rows whose prose ends in `(binding_publish_cancel)`. That is how ConsolePanel.tsx renders a class-B row.
  - step 10's catch is VOID when the outcome has come and FAIL otherwise;
  - step 11 watches for S-11 until the row leaves.
- **Step 13 is as -12 item 2 and -14 item 1 give it:**
  - FAIL when no call was recorded;
  - PASS on `cancelled`;
  - VOID only on `success` with exactly one call;
  - FAIL on any other outcome, and the FAIL line names the outcome, `succeeded-unaudited` included.
- Step 14 is unchanged.
- **`showJobs`, J-E1's standing step and the click catch are as item 8 gives them:**
  - `showJobs` waits within a bound for `#activity-tab-jobs`;
  - when the tab is absent it records FAIL and throws `Ended`, which gives exit 1;
  - when Activity does not open, the run is VOID.
  - J-E1's standing step waits for `button.filter-cancel` alone and reads the S-8 row and its Cancel on that reading.
  - The click catch reads once: FAIL while `filter-cancel` stands, VOID when it is gone.
- **The header** is true of the suite (see finding D-2 for one clause of line 11). It carries the clause that the click catch's FAIL branch is unmutated, in lines 14 and 15, and the step 11 false FAIL in lines 22 and 23.
- **"prepare":** the word occurs nowhere in the suite. The one `prepar` string left is the product's selector, `button.publish-preparing-cancel`.

**The README's Jobs entry** (n-25, n-26):
- Line 997 equals item 10's New byte for byte.
- Line 999 equals item 10's New byte for byte, followed by the worker's one sentence, which -14 item 3 rules. Only lines 997 and 999 change between X and R.
- Clause by clause, every clause of line 997, of line 999's "What it proves not" and of the worker's sentence is true of the suite and of the host:
  - the token is registered only after the picker returns (commands.rs, `binding_publish_export` before `run_export`);
  - after the token is removed, a cancel answers false, then S-11 shows, the outcome is success with one call, and the run ends with step 11's FAIL beside step 13's VOID, exit 1;
  - the relinquished statement comes only from `relinquishFill`, which only `handleCancelScan` calls.

**What holds (-12 item 3): the same.**
- Item 81's text holds, and all its comment symbols exist at R.
- Item 82's text holds.
- AF4 to AF6 and the result log's lines hold against main's export. While the picker is open and after it, the section reads "Preparing…" until the first progress event. AF5's two outcomes cover a true answer and a false one.
- The Jobs strings S-2, S-7, S-8, S-9 and S-11, and `Cancel` and `Cancelling`, are unchanged.

**Item 82's source comment.** Each Old span of the draft's finding 2 occurs once at X and nowhere at R. Each New span occurs once at R. Line 606 at R equals X's line with both spans replaced. Both New spans are true:
- `cancelControlVisible`;
- PublishPanel's own `requestExportCancel`, called by `handleCancelExporting`.

**Item 83** (n-28, n-29):
- Item 83's text at R equals ADV-2026-11-28-07 item 2's fenced text, with NN set to 83 and -14 item 4's Old sentence replaced by its New. The Old sentence occurs once in that text.
- The comment at R equals X's comment with -14's fenced sentence added before ` -->`, joined by one space. `<path>` is set to state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-14-pr-b-of-milestone-5-amendment-52-onto-the-form-with-step-11-declared-item-83-ruled-the-round-starts.md.
- The lines after item 83 are unchanged.
- Both are true at R:
  - `handleRecovered` raises `reopen-notice` once, only when the check names a difference;
  - only the arm that opens has a check, and it calls `handleAdmitted` before the raise. So the Recover is a new open, and `opened` in conditions.ts ends the earlier open's conditions.

**The unit mutations: all six as recorded and as predicted.** Sources: w-04 to w-15 and the recorded lines at A (n-23, n-24).

| Mutation | Recorded at A and in the log | Prediction of Amendment 52 |
|---|---|---|
| M-S7 | 3 failed, 6 passed: the third case at "and S-7 shows", and both J-R1 tests | met |
| M-S7b | 2 failed, 2 passed: the third case at "no scan row…", and J-A1 at "the row is gone" | met |
| J-A2 again (item 4) | 3 failed, 1 passed: case 1 at "ended removes the row"; case 2 at "the first run's row went…" (1, got 2); case 3 at "both runs ended: no row" (0, got 2) | met |
| M-E4a | 1 failed: the second case, `one.cancels()` expected 1, got 0 | met |
| M-E4b | 2 failed: case 1 at "ended removes the row", and case 2 at the surviving row's Cancel | met |
| M-E5 | 1 failed, 35 passed: C-U2c, order a, b, v | met |

- The patches are exactly the named one-condition edits. M-E5 is the declared pair.
- The OBSERVED lines name 4e10e64d "with this round's uncommitted tests". The vitest code frames in every log match A's file on each asserted line. Their constant offsets come only from the OBSERVED and RECORDED comment lines added afterwards. So the bodies observed are A's bodies, which are R's.

**The e2e mutations: 6 of 6 as predicted** (tester-mutations-2.md, and mu-04 to mu-09 in D:/wt-data/m5b-mut2-1213).
- **M-T:** FAIL at "Activity lists the Jobs tab", rc 1.
- **M-R1:** FAIL at the S-8 check ("row null"), rc 1. A VOID line follows, because the click catch found that the scan had ended.
- **M-R2:** FAIL at the S-8 check ("its Cancel false"), rc 1, followed by a VOID.
- **M-J2a:** FAIL at step 8, rc 1. The click check also FAILs, which follows from the missing row.
- **M-J2b:** FAIL at steps 11, 12 and 13, rc 1.
- **M-J2c:** step 11 passes; FAIL at steps 12 and 13, rc 1.
- Each diff is the one named change.
- No record in the tree at R calls an e2e mutation observed: a grep of the whole tree at R for M-J2a/b/c finds nothing, and jobs.mjs has no OBSERVED lines.
- J-E1 ran unmutated and PASSED all five of its checks in each of M-J2a, M-J2b and M-J2c.
- No unmutated run of J-E2 exists yet.
- In M-J2b and M-J2c, step 12's "0 rows before, 0 after" cannot tell a working counter from one that never counts, because those mutations make no call. See finding D-3.

**§7: no class 8 at all for the round, and one class 8 not yet recorded for the piece.**
- The round, by §7's command over X...R: 179 lines added and 33 deleted, 212 in all.
- The piece, by §7's command with base M (Amendment 17 D-1), at R: 1,257 lines (n-31-s7.txt).
- Per file against the ceilings:
  - jobs.mjs 287 of 420;
  - App.jobs.test 372 of 400;
  - JobsTab.test 126, jobs.test 95, jobs.ts 68, JobsTab 47, contributions 2, surfaceRegistry 2, styles 23 and package.json 1, each within its ceiling;
  - App.tsx 155 against 150, unchanged since c903e6b3, and already class 8 (Amendment 48).
- Amendment 15 item 5's two files: 7 lines against 0, already class 8.
- Amendment 16 item 3's three files: 69 lines (C-U2c adds 8 and D-4 adds 2), read under D-2 against 1,950.
- Records: KNOWN-LIMITATIONS 11 of 50, the walkthrough 14 of 120, the README 12 of 40.
- Not recorded anywhere: App.lateResult.test.tsx (2 lines) and StudioLayout.words.test.tsx (1 line) have no ceiling. The worker's report says "record no class 8". See finding D-1.

**The runs at R** (read as text):
- **w-verify.log:** the last line is `rc=0`.
  - vitest: 141 test files and 1758 tests passed. That is 1756 at X plus 2: the third case and C-U2c.
  - residency-trace 76 passed and 0 failed; citation-integrity 30 and 0; s5d-verdict 7 of 7; scratch-store 23 of 23.
  - typecheck, dev-origin, origin-event, adr-index (35), dist-clean and dist-notice all PASS.
- **w-build.log:** "built in 5.69s", then `rc=0`.
- **w-cites.txt:** "verify:cites PASS", 5230 files and 311 loose references. The file has no exit-code line; the worker's report gives exit 0.
- **Times:** the logs date from after R's commit time (10:40:15+01:00): cites 10:41, verify 10:44 and build 10:45.

## 5. The strings: no table string changes

- My own run of the same search against the given table finds the same one hit as out-strings-7639ca19.txt: 81 lines removed and 1213 added (n-34-strings.mjs, n-35-strings.out). My run adds a whole-string search and a search for JSX text; neither finds anything more.
- The hit is a line the branch added to App.conditions.test.tsx at S: a dated OBSERVED comment that quotes vitest's truncated output, holding AD-12's old fragment "The saved view was not a". It is a record of a past failure. It changes no string.
- **The Table tab label:** the line listing the tabs (App.table.test.tsx, and C-R3 in StudioLayout.test.tsx) gains only `"Jobs"`. The string `"[P6 placeholder] Table"` itself does not change, and it is not a row of the table.
- **S-12:** the piece does change the class-C statement S-12 in surfaceRegistry.ts, adding Jobs to the list of tabs. S-12 is milestone 5's own P6 draft and not a row of the 69.
- **What strings.mjs can miss:**
  - a change in the middle of a long string whose first and last 24 characters lie on lines that did not change, such as JSX text across lines or concatenated pieces;
  - a short string (under 12 characters) that appears outside quotes, such as JSX text like `>Cancel<`;
  - a string whose source form differs from the table form: escapes or entities, typographic against straight quotes, `{n}` against `${…}`, or a draft mark that is not at the start;
  - a string assembled at run time, such as `CHANGED_TEXT.replace`;
  - a change in use with no literal on the changed line, such as a component that stops rendering a constant or a constant that is renamed.
  - It reads only the changed lines (-U0).

## 6. The three posture sentences at R

The piece's paths since M include nothing under docs/, protocol/ or frontends/shell/src-tauri (0 paths).
- **(a) What docs/09 covers:** changes nothing. The piece adds no grant, no network access and no new action surface. The Jobs row's Cancel is the existing `binding_publish_cancel`, which is recorded in the Console.
- **(b) How the data plane admits a consumer (protocol/, ADR-019, ADR-020):** changes nothing. There is no protocol path and no data-plane consumer. The Jobs tab reads App's existing `scanState` and `exportJobs` only.
- **(c) What the page may call (capabilities and the shell's command handler list):** changes nothing. There is no capability file and no handler. The page's calls are the existing `publishCancel`, and `cancelStream`/`relinquishFill` through `handleCancelScan`.

## 7. The shell's package.json: yes

Against M, the file gains one line, `"e2e:jobs": "node e2e/jobs.mjs",`. It changes no dependency line, and no lockfile is among the piece's 21 paths at R.

## Findings

**D-1: KNOWN-LIMITATIONS is not involved; this is §7 and the closing amendment.**
- **Class:** Documentation (Round 25: a §7 overrun not recorded as class 8). It does not block, and must be fixed before the merge.
- **What goes wrong:** App.lateResult.test.tsx (2 lines) and StudioLayout.words.test.tsx (1 line) joined the piece under ADV-2026-12-13-10 items 3 and 4. They have no §7 ceiling. The form reads such files as class 8 against 0: that is Amendment 20 item 3's reading of Amendment 15 item 5's two files. Nothing records them as class 8, and the worker's report says it records none.
- **The other new lines:** C-U2c's 8 lines and D-4's 2 lines fall in Amendment 16 item 3's files. Amendment 52 does not say which reading applies to them.
- **New, for the closing amendment** (the custodian's words, not the human's):
  - "§7 at 7639ca19, by §7's command with <base> e2777980: 1,257. App.lateResult.test.tsx 2 and StudioLayout.words.test.tsx 1, paths of the piece under ADV-2026-12-13-10 items 3 and 4, have no ceiling: class 8 against 0, as Amendment 20 item 3 reads Amendment 15 item 5's files. Amendment 16 item 3's three files at 69, C-U2c's 8 and D-4's 2 among them, are read under Amendment 17 D-2, against 1,950: not class 8."
  - Clause check: numstat in n-31-s7.txt; the readings are in Amendment 17 item 4 and Amendment 20 item 3.

**D-2: frontends/shell/e2e/jobs.mjs, header line 11.**
- **Class:** Documentation. It does not block.
- **What goes wrong:** the line says the Jobs-tab check runs "before J-E1, and again before J-E2". In fact `showJobs` runs inside `jE1`, after the open and the Apply, and inside `jE2`, after the export starts.
- **Whose words:** the worker's, not the human's. The worker applies them with no re-gate, and the PR body lists them.
- **Old, verbatim:** `// Before J-E1, and again before J-E2, a check that Activity lists the Jobs tab (FAIL, and the run ends with exit 1, when it does not; VOID when Activity does not open).`
- **New:** `// In J-E1 after its Apply, and in J-E2 after its export starts, before any other check of that test: a check that Activity lists the Jobs tab (FAIL, and the run ends with exit 1, when it does not; VOID when Activity does not open).`
- **Clause check:**
  - `jE1` calls `showJobs` after `page.click("button.filter-apply")` and before the standing record.
  - `jE2` calls `showJobs` after `exporting` starts and before step 8's record.
  - `showJobs`'s record is the first record of each test.
  - When the tab is absent, `showJobs` throws `Ended`, which gives exit 1.
  - A toggle that cannot be clicked, or a region that does not open within 20 s, throws `Void`.

**D-3: tester-mutations-2.md, the section "Console rows in the page while Jobs was shown".**
- **Class:** Documentation. It does not block.
- **What goes wrong:** the section argues that because "0 rows before the click, 0 after" was read in M-J2b and M-J2c, the Console's rows were readable. Those mutations make no `publishCancel` call, so a count of 0 cannot tell a readable Console from an unreadable one.
- **Why it is not Evidence:** the code does support the conclusion. StudioLayout renders every Activity panel and hides the ones not shown with `hidden`, and ConsolePanel renders class-B rows as `${effect} (${command})`. So the claim is supported, but not by the reason the report gives.
- **The fix:**
  - The filing note, or the closing amendment, says that this section does not answer ADV-2026-12-13-12 item 8 or Amendment 52 item 15.
  - The series' unmutated step 12 is what proves the count.
  - Suggested words (the custodian's): "The report's reading of the Console from a count of 0 under M-J2b and M-J2c is not evidence that the rows were in the page: neither mutation makes a cancel call. The series' report answers ADV-2026-12-13-12 item 8."

**Notes, not findings:**
- CUT-STATE row 1213w at N says M-T and M-R1 "ended VOID at the suite's attach wait". That row predates ADV-2026-12-13-16. Row 1213x records them as harness VOIDs, and no record in the tree at R repeats the wording.
- The sign-off trailers on the piece's commits follow the repo's practice: main's recent commits carry them too.

## Files read
- Given, in D:/wt-data/m5b-read-1213/ref-rv: all 13 files.
- By git:
  - at N: the form; ADV-2026-12-13-10, -11, -12, -14 and -16; ADV-2026-12-12-26; ADV-2026-12-13-06; ADV-2026-11-28-07; the architect's draft and final text; the late Completed observation report; state/CUT-STATE.md, the lines naming M-J2 only;
  - commits and files at B, S, M, T, H, D, W, X, A, E, R and 3f4cbcff, including App.tsx, jobs.ts, JobsTab.tsx, jobs.mjs, conditions.ts, the tests, PublishPanel.tsx, publish/client.ts, publish/types.ts, e2e-test-surface.ts, RecoveryOffer.tsx, StudioLayout.tsx, ConsolePanel.tsx, commands.rs, the README, KNOWN-LIMITATIONS, the walkthrough and docs/09's head.
- Workers' and testers' folders:
  - D:/wt-data/m5b-round-1213/w: w-03, w-04 to w-15, w-16, w-verify.log, w-build.log, w-cites.txt, w-s7count.txt and m-01/m-02.
  - D:/wt-data/m5b-mut2-1213: mu-04 to mu-09, the logs and diffs.
- My files, all in D:/wt-data/m5b-read-1213/rv:
  - n-01, n-02, n-03 and n-04;
  - n-05 and the n-06-r10, -r11, -r12, -r14 and -r16 copies;
  - n-07 to n-41.
  - n-26's exit 1 is my own slicing artifact: the jobs.ts code span's leading space. n-40 and n-41 recheck it with exit 0.

**Paths I needed and was not given:** none.

## Departures from the brief
1. I ran `ls -la` once on D:/wt-data/m5b-round-1213/w, and `ls` twice on D:/wt-data/m5b-mut2-1213 (once alone, once inside a loop to pick log names). Both folders are outside my own and the ref folder.
2. Many read-only git reads (show, diff, grep) printed to the conversation without being saved to my folder. Every check whose result I rely on above is saved in n-01 to n-41, with its exit code printed in the same call.
3. The output of `git log S..R` (n-03) was too large to show, and the harness saved it to its own tool-results file under <profile>. I did not open that file; the six round and merge commits come from its preview.
4. The brief's first line has no field for it, so I added `<branch> @ <commit>` at the end of the first line, as the standing Round 25 item 2 rule asks.

REPORT PATH: state/consults/gates/2026-12-13-shell-migration-milestone-5-pr-b-round-narrow-read-reviewer.md
No call was refused.
