*The reviewer's confirming read 3 of ADV-2026-12-06-09 item 4 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-the-humans-six-platform-reports-of-2026-12-06-five-read-and-placed-the-sixth-read-later.md`), reading only, on the leads E-1 to E-5 and D-1 to D-4 of the independent review filed as `state/drafts/2026-12-06-platform-independent-review-milestone-5-pr-b.md`, D-2 first, at the head of milestone 5 PR B, c903e6b359c9877d22825530daf95a15ab8babc3, in its own checkout. Its report goes to the advisor, who rules what becomes a correction; it proposes no fix. Its dispatch is noted at 2026-12-06T02:25:03Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T02:32:10Z (date -u, the hold note), with the harness's two-space indent removed (21435 bytes, sha256 b5dbfdfccec28ed725538edb14a447afeb8031f987d942380eec27440878b0a7); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T02:24:58.412Z to 2026-12-06T02:31:00.854Z, the model claude-opus-5-5 only (90 records); tool_use items Bash 92, Read 14 as the script counts them over the records (the completion notice gave 53 tool uses; the counts here are twice that, the report lists 26 numbered command groups); 46 Bash calls had the main checkout as their starting folder, the shell default; the facts script does not show their commands, and the report says every Bash call began with a cd to its own checkout or its folder. No call refused. It is a read for the advisor, not a gate verdict.*

---

CONFIRMING READ c903e6b3: TRUE D-2, E-1, E-2, E-3, E-4, E-5, D-1, D-3, D-4; FALSE none; NOT ESTABLISHED none (two sub-claims inside E-1 are not established; they are named under E-1)

Reviewed: cut/shell-migration-milestone-5-pr-b @ c903e6b359c9877d22825530daf95a15ab8babc3. Checked first: HEAD was c903e6b3, the porcelain was empty (0 lines), and the four ref/ files matched SIZES.txt by byte size and sha256. The ref/ copy of the form has the same sha256 (d7f3c7d1…b1b3) as `governance/forms/frontends/SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md` at the checkout's origin/main (cec27a45).

## 1. D-2: is the removal of J-A2's assertion recorded?

**(a) The removal is as the review says: TRUE.**
- `git show 12f326aa -- frontends/shell/src/App.jobs.test.tsx` has exactly one changed line, in the case "J-A2: two runs are two rows, in report order, and each leaves when its own run ends". Verbatim:
```
-    expect(q("#activity-panel-jobs .jobs-empty")).not.toBeNull();
```
- That line was added at 0d38b74c, the red tests commit. The 0d38b74c..c903e6b3 diff of the file shows it gone at the head and not put back.
- My script ran `git diff -U0 0d38b74c 2aa41daf` over every test file and e2e script (log mc-02). It found two removed `expect(` lines inside the piece: this one, and J-A1's `toBeTruthy`, which was replaced by the relinquished-statement regex.
- The commit message of 12f326aa names the removal and its cause. Verbatim: "App.jobs.test.tsx's last assertion of J-A2's second test (S-7 after both runs end) is dropped: the first look's scan is still in flight in that test, so the list is not empty there."

**(b) Does the form on main name the removal and its cause? It names the edit, not what was removed or why. The what and why are only in gate records that amendments cite.**
- Amendment 19 item 4 says, verbatim: "12f326aa's edit of J-A2's second test after 0d38b74c". It lists this under "Named for the gates, not ruled here".
- Amendment 20 item 3 says, verbatim: "D-1 goes to PR B's closing amendment … 12f326aa's edit of J-A2's second test".
- Neither amendment says which assertion was removed or why. No other amendment, ruled clause or test row says so. The form has no mention of `jobs-empty`, and neither has §4's J-A2 row.
- Amendment 48, the closing amendment, does not carry the item. Its D-1 text (item 1) holds only the two class 8 entries of Amendment 20 item 3's list, so Amendment 20 item 3's order is not met. ADV-2026-11-30-24, which rules what Amendment 48 holds, does not mention Amendment 20 item 3's list.
- Gate records that amendments cite, on origin/main, do state the what and the why:
  - `state/consults/gates/2026-11-28-shell-migration-milestone-5-pr-b-code-worker-report.md`, cited by Amendment 19 item 1. Section 6, "Departures and notes", verbatim: "12f326aa edited the already-committed App.jobs.test.tsx. I dropped J-A2's second-test assertion that S-7 shows after both runs end, because the first look's scan is still in flight in that test. The commit message says so."
  - `state/consults/gates/2026-11-28-shell-migration-milestone-5-pr-b-build-gate-architect.md`, cited by Amendment 20 item 1. Section "The worker's departures", verbatim: "**12f326aa's edit to J-A2's second test, after 0d38b74c committed it red: record it (D-1).** The dropped assertion (S-7 once both runs end) was not in J-A2's row, and J-R1 covers S-7. It was not class 3 or class 9."
  - `state/consults/gates/2026-11-28-shell-migration-milestone-5-pr-b-build-gate-reviewer-read-part.md`, cited by Amendment 23 item 1. Section 11, verbatim: "12f326aa's edit of J-A2's second test came after 0d38b74c. The red-before at 0d38b74c was the whole file's import failure, so no red result of that test is changed. Already named for D-1."
- No KNOWN-LIMITATIONS item mentions it. I grepped `KNOWN-LIMITATIONS.md` at the head and on origin/main for `jobs-empty`, 12f326aa, J-A2 and S-7's text: no match.
- So the review's sentence "No amendment says what was removed or why" is true of the amendments' own text. The worker report and the architect's gate record do carry the what and the why. The architect's gate classes the removal "not class 3 or class 9" and orders it recorded, and the record it ordered is missing from Amendment 48.
- On the human's rule: item 1 of the filed message of 2026-11-22 says, verbatim, "Removing or replacing an unreliable assertion requires an explicit, recorded decision; budget exhaustion is not grounds for silently deleting a test." and "A fix names the cause and shows why it addresses it." That item is about unreliable (flaky) assertions. By my reading this removed assertion would fail every time in that setup; it is not flaky. Whether the rule reaches this removal is the advisor's to rule; I do not rule it.

**(c) The review's suspected reason holds by the code at the head: TRUE, by reading. Nothing was run.**
- In the second J-A2 case, `open("C:/data/a.parquet")` starts the first look's untiled stream, `st_t1`. The case never delivers a batch or a terminal on it. Contrast the J-A1 helper `openWithOnePendingTile`, which does deliver them.
- `frontends/shell/src/residency/candidateArmSession.ts`: the untiled-stream start sets `untiledStreamHandle = stream;` and then calls `syncScanLiveness()`. `hasOutstandingWork()` returns `untiledStreamHandle !== null || manager.trackedTileCount > 0`, and `syncScanLiveness` then sends `applyScanEvent({ kind: "issued", … })`.
- `frontends/shell/src/App.tsx`: in `nextScanState`, "issued" gives `issuing`, and `isScanInFlight` is true for `issuing`. The Jobs slot is rendered with `jobsFrom(scanState, exportJobs, isScanInFlight)`.
- `frontends/shell/src/jobs/jobs.ts`, `jobsFrom`: it lists `{kind: "scan"}` while `isInFlight(scanState)` holds.
- `frontends/shell/src/jobs/JobsTab.tsx`: `.jobs-empty` renders only when `jobs.length === 0`.
- So once both exports have ended the scan row still stands, and the removed assertion could not hold.
- Side claim checked: at the head, S-7 is asserted only in `frontends/shell/src/jobs/JobsTab.test.tsx` (J-R1). `frontends/shell/e2e/jobs.mjs`, `jE2`, reads `.jobs-empty` but only prints it in the detail of the "row leaves" check. No App-level test asserts S-7: TRUE.

## 2. The other leads

**E-1. A Jobs row or Jobs tab that never appears ends `jobs.mjs` VOID (exit 2), never FAIL.**
**TRUE at c903e6b3.**
- `jE1`: `waitFor("the Jobs scan row and FilterPanel's Cancel", …, (r) => r.scanRow !== null && r.filterCancel)`. `waitFor` throws `Void` on timeout, before any `record`. In `main`, a VOID exits 2 when `results.every((r) => r.ok)`, which is true for an empty list.
- `jE2`: `if (standing === null) throw new Void("the export row never stood before the prepare ended: the prepare was too quick to cancel (H4's precondition)");`. Nothing consults `settled` before choosing VOID, so the cause this message names is never checked. With J-E1's four checks passed, this exits 2.
- `showJobs`: `await page.click("#activity-tab-jobs");` has no catch. A missing tab gives a Playwright timeout. That is not a `Void`, but `main`'s catch sets `voided = \`fatal: …\`` for any error, so the run exits 2. `frontends/shell/e2e/lib.mjs` has no `setDefaultTimeout`.
- The click catches in `jE1` and `jE2` turn any click failure into the Void "…gone before the click…". By Playwright's actionability rule, a button disabled from the start would also land there.
- Not established (each needs a run under the mutation):
  - the review's "the last reading will usually show both gone";
  - whether the prepare is still pending at `jE2`'s 20 s bound.
  Neither changes the VOID outcome.
- **Where the gap is:** in which outcome the step gives, not in what it asserts.
  - The form's J-E1 and J-E2 rows (Amendment 2, section E-1 item 4) and the e2e README's Jobs section both give "the row … stand[s]" as a checked outcome.
  - The script treats the row's absence as VOID.
  - Amendment 2's red-before table gives J-E1's reason as "the suite and the Jobs tab are absent". With the suite present and the tab absent, the suite would end VOID.
- **Declared?** In part.
  - The README Jobs section and `jobs.mjs`'s header comment both list "a row never standing" as a VOID cause.
  - In the form, Amendment 15 item 7 declares VOID only for J-E2's row "gone before the click". No amendment or KNOWN-LIMITATIONS item says the row-stands property cannot FAIL.
  - Amendment 48 item 5's four mutations do not remove a row, so none of them exercised this.

**E-2. J-E1's "the row and button.filter-cancel are gone" passes when the Jobs Cancel does nothing, because the scan can end on its own.**
**TRUE at c903e6b3.**
- `jE1`: `waitFor("the row and FilterPanel's Cancel to go", …, (r) => r.scanRow === null && !r.filterCancel, 20_000).catch(() => read(page))`, then `record("J-E1: the row and button.filter-cancel are gone", after.scanRow === null && !after.filterCancel, …)`. The predicate is met by the scan's natural end as well as by Cancel.
- Amendment 48 item 5, M1, verbatim: "Its step on the row and the Filter panel's Cancel being gone passed. The status read showed all features, so the scan had ended on its own before that check."
- **Where the gap is:** in what the step asserts. It cannot tell Cancel from the scan's own end. That step gives PASS; the run still FAILs under M1, through the status step.
- **Declared?** Amendment 48 item 5 M1 records the observation. The e2e README's Jobs section ("it clicks Cancel in Jobs and checks that the row and `button.filter-cancel` are gone") does not state the limit.

**E-3. J-E2's Cancel check passes even if `run.cancel()` is never called.**
**TRUE at c903e6b3.**
- `jE2`'s check is `answered.notCancelled === jobsWord("NOT_CANCELLED_TEXT") && answered.exportCancel === "Cancel" && answered.exportCancelDisabled === false`. It reads only the DOM.
- `requestExportCancel` (`jobs.ts`) shows S-11 and puts Cancel back on any `false`. A mirror in `handleExportRunning` (`App.tsx`) that passes a stub `cancel` resolving `false` would give the same DOM as H4's real answer.
- `jobs.mjs` uses `consoleHandle` only for `renderTrace()` in `settle`, and for `dispose()`. A grep finds no `binding_publish_cancel` in the file.
- §2.5 item 5 reads, verbatim: "`ExportRunReport` as consumed by Jobs (unchanged interface): J-A2, then J-E2." That the call is made is asserted only by J-A2 (`first.cancels()` is 1), against the PublishPanel stand-in.
- **Where the gap is:** in what the step asserts. It never observes the call; the outcome is PASS.
- **Declared?** In part.
  - Amendment 48 item 4 (the advisor's words) declares the narrower point: `false` and a rejection look alike, and the Console's `binding_publish_cancel` row was not read.
  - The README's "What it proves not" names "a Cancel that reaches a running export".
  - Neither says that a Cancel that sends no call also passes.

**E-4. J-A2's second case is titled "in report order, and each leaves when its own run ends", but asserts only row counts.**
**TRUE at c903e6b3.**
- `frontends/shell/src/App.jobs.test.tsx`, the case titled verbatim "J-A2: two runs are two rows, in report order, and each leaves when its own run ends". Its only assertions on rows are `toHaveLength(2)`, `toHaveLength(1)` and `toHaveLength(0)`.
- `handleExportRunning` (`App.tsx`) appends with `setExportJobs((jobs) => [...jobs, { id, cancel: report.cancel }])` and removes with `setExportJobs((jobs) => jobs.filter((job) => job.id !== id))`.
  - A removal of the last row, or a prepend, gives the same counts, so the case would pass. This is by reading; no mutation was run.
  - With a removal of the last row, the row left standing after `one.end` is `one`'s, holding an ended run's `cancel`.
- No other App-level test drives two runs: `.jobs-row-export` appears only in `App.jobs.test.tsx`, `JobsTab.tsx` and `jobs.mjs`. J-U1 (`jobs.test.ts`) pins order only inside `jobsFrom`.
- **Declared?** No.
  - §4's J-A2 row claims no order.
  - Amendment 48 item 1's D-1 text names "8 MISS rows" of verify-mutation, and the reviewer's read part lists J-A2's second case among them. That is the tool's checklist reading, not a declaration of this gap.

**E-5. C-U2b's "urgency 2 is unchanged" is not pinned across routes.**
**TRUE at c903e6b3, by reading.**
- In `frontends/shell/src/conditions/conditions.test.ts`, every test holding more than one urgency-2 condition puts them all on `stream-terminal`: C-U2, C-U2b and C-U3, and the C-U7 cap family through its stream-terminal helper.
- C-U6 has `viewport-refusal` beside two stream-terminal refusals, but it reads `all(…)`, which is `Object.values(state.byId)` and unordered.
- `ProblemsTab.test.tsx` (C-R2) and the `App.conditions.test.tsx` cases hold only a single urgency-2 route at a time.
- `ordered` (`conditions.ts`) applies the route order only under its two `urgency === 3` guards. With both guards dropped, these tests keep their expected order, since inside one route `seq` ascending still decides.
- Amendment 16 item 3 rules, verbatim: "Within urgency 3 only, the notices of the route raised most recently come first". I did not read ADV-2026-11-27-42 item 1 itself.
- **Declared?** No. Amendment 16 item 3 and Amendment 17 item 5 (D-3) name only the two recorded mutations.

**D-1. Amendment 48 does not carry what Amendment 20 item 3 sent to the closing amendment.**
**TRUE at c903e6b3, on the form on main.**
- Amendment 20 item 3 lists seven entries.
- Amendment 48 item 1's text carries two of them: App 155 against 150, and Amendment 15 item 5's two files.
- Five are missing:
  - `jobsFrom`'s third parameter (§2.4 shows `jobsFrom(scanState, exportJobs)`);
  - 12f326aa's edit of J-A2;
  - C-U2b's second mutation also failing C-U3 and C-U7;
  - how §4's first text check is read;
  - §2.2's `ordered` sentence.
- The architect's run part (`…-build-gate-architect-run-part.md`, section 7, N-1) says Amendment 20 item 3's D-1 "goes into the closing amendment by reference and hash only". Amendment 48 has no such reference.
- On "named in Amendments 19 and 20": Amendment 19 item 4 names only two of the five; Amendment 20 item 3 names all five.
- None of the five is classed in an amendment. The architect's read-part gate classes two of them, in its section "The worker's departures": the third parameter as not class 9, and the J-A2 edit as not class 3 or 9.

**D-3. In the walkthrough, Part AF's heading and the result log's first sentence say "PR A".**
**TRUE at c903e6b3.**
- `frontends/shell/MANUAL-WALKTHROUGH.md`, Part AF:
  - the heading ends "(shell-migration-milestone-5, PR A)";
  - the result log's first sentence reads "Fill in after running the rows above (the shell-migration-milestone-5 Part AF, PR A).".
- The Part holds AF4 and AF5 (PR B) and AF6 (both PRs' strings). The opening paragraph does say "for PR A and PR B", and the log's second sentence names AF4 and AF5 as PR B's.
- Not declared.

**D-4. `ordered`'s doc comment speaks of "the reopen notices of an earlier open", which cannot be in the list.**
**TRUE at c903e6b3, with one reading caveat.**
- `conditionsReducer`'s `opened` case ends every condition of another generation. `visibleFor` filters by `generation === resource`. The reopen-notice raise in `App.tsx` (`handleReopened`) is under `next.dataset`, the generation of the open being made.
- So any reopen notice in the list belongs to the current open and was raised before the save.
- The sentence is untrue if "an earlier open" means an earlier generation, which is how the file uses "open". It is true only if "earlier" means "earlier than the save".
- Not declared.

## 3. Checked, no finding (N-7 to N-9)
- **N-7:** confirmed by the mc-02 diff. The only removed `expect(` line inside the piece is D-2's. J-A1's `toBeTruthy` became the regex, which is a strengthening. The two tab-list replacements came at 0d38b74c (mc-03), and Amendment 15 item 5 allows them by name.
- **N-8 and N-9:** no lead found true turns on them, and none makes me doubt them.

## Findings beyond the leads
None. Two related facts are already inside the leads above, not new findings:
- `jE2`'s VOID text names a cause it does not check (E-1).
- Amendment 20 item 3's list has no reference in Amendment 48 (D-1).

## Files read, with the part read
- `D:/wt-data/m5b-confirm-1206/ref/ADV-2026-12-06-09.md`: whole.
- `…/ref/platform-review-milestone-5-pr-b-as-filed.md`: whole.
- `…/ref/humans-message-2026-11-22-as-filed.md`: whole.
- `…/ref/m5-form-at-main.md`:
  - §2.2 to §2.5;
  - Amendment 2: E-1 item 4's J-A1 and J-E1 rows and §3 rows, and the table "The new or changed tests…";
  - Amendment 15 items 6 to 8;
  - Amendments 16 to 24;
  - Amendments 44 to 48;
  - greps for 12f326aa, jobs-empty, J-A2, J-E1, J-E2, third parameter, `ordered`, text check, and the headings.
- At the head:
  - `frontends/shell/src/jobs/jobs.ts` and `JobsTab.tsx`: whole;
  - `frontends/shell/src/App.jobs.test.tsx`: whole;
  - `frontends/shell/src/App.tsx`: `ScanState`, `nextScanState`, `isScanInFlight`, `handleExportRunning`, the baseline manager and `issueViewportQuery`, and the reopen raise;
  - `frontends/shell/src/residency/candidateArmSession.ts`: `hasOutstandingWork`, `syncScanLiveness`, and the untiled-stream start;
  - `frontends/shell/e2e/jobs.mjs`: whole;
  - `frontends/shell/e2e/README.md`: the Jobs section;
  - `frontends/shell/src/jobs/jobs.test.ts`: J-U1;
  - `frontends/shell/src/jobs/JobsTab.test.tsx`: J-R1;
  - `frontends/shell/src/conditions/conditions.ts`: `ordered` and the `opened` case;
  - `frontends/shell/src/conditions/conditions.test.ts`: the helpers, C-U2, C-U2b, C-U3, C-U6 and the C-U7 family;
  - `frontends/shell/src/conditions/ProblemsTab.test.tsx`: C-R2;
  - `frontends/shell/src/App.conditions.test.tsx`: test titles and the C-A1 to C-A4 lines;
  - `frontends/shell/MANUAL-WALKTHROUGH.md`: Part AF's heading, rows and log;
  - `KNOWN-LIMITATIONS.md`: grep only.
- Through `git show origin/main:` (git reads with -C D:/wt/m5b; these go through the repository's shared object store):
  - the code worker report: section 1 lines grepped, and section 6;
  - the architect's read-part gate: the head, "The worker's departures", "Scope and §7", D-1 and D-2;
  - the reviewer's read part: selected checks, section 11, D-1 and D-2;
  - the reviewer's run part: section 8 (copy mc-01);
  - the architect's run part: D-1 and section 7 (copy mc-04);
  - ADV-2026-11-30-24: whole;
  - `KNOWN-LIMITATIONS.md`: grep only.

## Commands run (all read-only; every Bash call began with `cd D:/wt/m5b` or used my folder)
1. `git rev-parse HEAD`; `git status --porcelain | wc -l`; `ls` of my folder; `cat` of SIZES.txt: rc 0 each.
2. `stat` and `sha256sum` of the four ref files: rc 0.
3. `git log --oneline --first-parent d6c2daf6..c903e6b3`; `git show --stat 12f326aa`; `git show --stat 0d38b74c`: rc 0.
4. `git show 12f326aa -- …App.jobs.test.tsx`; `git log 12f326aa..c903e6b3 -- …`; `git diff 0d38b74c c903e6b3 -- …`: rc 0.
5. grep of the ref form for 12f326aa, jobs-empty and the headings: rc 0. `wc -l` and grep J-A2: rc 0.
6. `ls state/consults/gates | grep`: rc 1 (not on the branch). `git branch -a`; `git rev-parse origin/main`: rc 0.
7. `git log -1 origin/main`; `git ls-tree origin/main | grep`: rc 0.
8. `git ls-tree` of the forms; `git show` of three gate reports with grep: rc 0.
9. `git show` of three gate reports with `sed` excerpts: rc 0 (no error output).
10. `cat -n` of jobs.ts and JobsTab.tsx: rc 0. `cat -n` of App.jobs.test.tsx, in two parts: rc 0.
11. greps and `sed` of App.tsx and candidateArmSession.ts, three calls: rc 0.
12. grep for jobs-empty/S-7 over `src`: rc 0. `sed` of JobsTab.test.tsx: rc 0.
13. grep of e2e for jobs-empty: rc 0. grep of `frontends/shell/KNOWN-LIMITATIONS.md`: rc 2 (wrong path; no such file). `cat -n` of jobs.mjs: rc 0.
14. `git ls-files | grep KNOWN-LIMITATIONS`: rc 0. grep of `KNOWN-LIMITATIONS.md` at the head: rc 1, and on origin/main: rc 1 (no match).
15. `git show origin/main:<form> | sha256sum`: rc 0. `git show` of ADV-2026-11-30-24: rc 0.
16. `git show` of the reviewer's run part into mc-01, then grep: rc 0. `sed` of mc-01: rc 0.
17. grep of the ref form for D-1's entries: rc 0. `sed` excerpts of the ref form: rc 0.
18. grep and `sed` of `e2e/README.md`: rc 0.
19. `grep -l jobs-row-export`: rc 0. `sed` of jobs.test.ts: rc 0.
20. `sed` of conditions.ts and conditions.test.ts; three greps: rc 0. `sed` of the C-U6 and App.conditions lines, and ProblemsTab.test.tsx: rc 0.
21. grep and `sed` of MANUAL-WALKTHROUGH.md: rc 0.
22. grep and `sed` of conditions.ts `opened` and the App.tsx reopen raise: rc 0.
23. grep of jobs.mjs for binding_publish_cancel and `consoleHandle.`: rc 0. grep of lib.mjs for setDefaultTimeout: no match (piped; rc 0).
24. `git diff -U0 0d38b74c 2aa41daf` into mc-02: rc 0. `git diff -U0 d6c2daf6 0d38b74c` into mc-03: rc 0. greps of both: rc 0.
25. `sed` of candidateArmSession.ts at the untiled start: rc 0.
26. `git show` of the architect's run part into mc-04, then grep and `sed`: rc 0.

Logs in D:/wt-data/m5b-confirm-1206:
- mc-01-reviewer-run-part.md
- mc-02-test-diff-0d38-2aa4.txt
- mc-03-test-diff-d6c2-0d38.txt
- mc-04-architect-run-part.md

No node command was run, and nothing was built.

REPORT PATH: state/consults/gates/2026-12-06-shell-migration-milestone-5-pr-b-confirming-read-of-the-platform-review-at-c903e6b3-reviewer.md

No call was refused.
