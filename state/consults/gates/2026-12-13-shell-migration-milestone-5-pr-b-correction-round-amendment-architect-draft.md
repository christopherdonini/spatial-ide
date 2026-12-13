# PR B of milestone 5 (shell-migration-milestone-5): the correction round's amendment, the architect's draft

*Filed by the custodian as received, under ADV-2026-12-13-10 item 5 and ADV-2026-12-13-11 items 4 to 6, at the advisor's request to rule it from a filed text. The report of the architect (Opus), the draft of the form's next amendment (52), read at the local read tree 8a138462, whose tree is the tree of the published merge 3e1748ab (git rev-parse, both b14aa5f0). By the facts script its first call was at 2026-12-13T07:18:28.134Z and its last at 2026-12-13T07:31:17.413Z, on claude-opus-5-5 alone, its calls Read 78, Grep 104, Glob 6, SubagentHandback 1, none in the main checkout. Received before 2026-12-13T07:32:35Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (27240 bytes, sha256 98893e528d360cd82d754da83a59fb64bb6827ca4cb5e6ab352bc794bf2ecb20). Nothing is changed. A draft, not a gate verdict; the advisor rules it before any of the round's code.*

---

DRAFT, read head 8a138462 (the merge of branch head c903e6b3 and main e2777980), branch cut/shell-migration-milestone-5-pr-b. What the draft does: it records D-2 and does not restore it. It asserts S-7 again in a new third case of J-A2, after the first look has ended. It sets out E-1 to E-5 as class 9 changes of steps, and moves J-E2 onto main's hook and its one export command. E-2 is declared in the README, not made to tell the two endings apart. D-3 and D-4 are given as Old and New. No executable line of product code changes. Two comment lines in product files change: line 217 of conditions.ts and line 50 of jobs.ts.

**Verdict** (this is a draft for the advisor, not a gate): no Architecture finding. There is one Evidence finding from the main-in, which this draft resolves: J-E2 calls a hook that no longer exists, and H4's premise no longer holds. There are three Documentation and words findings, each given as Old and New, and two notes on the mutation design that the advisor needs to rule. The findings are listed after the clause checks.

````text
## Amendment <N> — 2026-12-13 — the custodian's: PR B's correction round, recorded before its code (class 9), under ADV-2026-12-06-12 items 9 to 11 and 16, ADV-2026-12-13-10 item 5 and ADV-2026-12-13-11 items 4 to 6

*Written after PR B's outcomes were seen, against the merge of main e2777980 into c903e6b3. A line number with no commit named is at that merge's tree as the round starts. Passages marked verbatim are copied by script from their files; the rest is references. Nothing above is edited.*

1. **D-2, the removed assertion: recorded, not restored** (ADV-2026-12-06-12 item 9).
   - The line is the `.jobs-empty` expectation of J-A2's second case. It was added at 0d38b74c and removed at 12f326aa.
   - Its cause is recorded in four places:
     - the commit message of 12f326aa;
     - section 6 of `state/consults/gates/2026-11-28-shell-migration-milestone-5-pr-b-code-worker-report.md`;
     - the second bullet of "The worker's departures" in `state/consults/gates/2026-11-28-shell-migration-milestone-5-pr-b-build-gate-architect.md`;
     - section 1 (b) and (c) of `state/consults/gates/2026-12-06-shell-migration-milestone-5-pr-b-confirming-read-of-the-platform-review-at-c903e6b3-reviewer.md`.
2. **The four other entries of Amendment 20 item 3 that Amendment 48 left out** (the confirming read's D-1). Each is given by reference, to the architect's build gate report named in item 1, section "Documentation", D-1:
   - (a) `jobsFrom`'s third parameter: that report's section "The worker's departures", first bullet. It is not class 9.
   - (b) C-U2b's second mutation also failed C-U3 and C-U7: the second OBSERVED line above C-U2b in `frontends/shell/src/conditions/conditions.test.ts`, line 84.
   - (c) How §4's first text check is read: D-1's sixth bullet in that report.
   - (d) §2.2's bullet on `ordered(list)` is superseded by Amendment 16 item 3.
3. **Where what the dropped line checked is asserted again: a third case of J-A2** (item 9, the proposal).
   - The second case keeps its first look in flight, as 12f326aa records. In that case the scan row stands, and S-7 cannot show there.
   - The third case opens a dataset, delivers the first look's batch and its `Completed` terminal on `st_t1` (as `openWithOnePendingTile` does, lines 219 to 222 of `App.jobs.test.tsx`), and shows Jobs.
   - It then expects no scan row, reports two runs, expects two rows, ends both, and expects `.jobs-empty` to read `NO_JOBS_TEXT`.
   - Why the assertion holds there:
     - The terminal clears the untiled handle (`candidateArmSession.ts` line 1386).
     - No tile is planned:
       - the test's canvas stand-in has no `shownViewportBbox` (lines 122 to 146 of the test; the plan is skipped at `candidateArmSession.ts` lines 1539 to 1540);
       - `establishGridFrame` plans nothing (`tileViewportStreamManager.ts` lines 478 to 481);
       - the stand-in never calls `onViewportChanged`.
     - So `syncScanLiveness` (line 1545) dispatches `reset` (lines 630 to 638). The state becomes `idle` (`App.tsx` lines 540 to 541), `isScanInFlight` is false (lines 552 to 554), and `jobsFrom` lists no scan (`jobs.ts` line 42).
     - With both runs ended, `exportJobs` is empty (`App.tsx` line 1399), and `JobsTab` renders S-7 (`JobsTab.tsx` line 31).
   - The run ends use main's shape, as in ADV-2026-12-13-11 item 3.
   - Mutations:
     - M-S7: delete line 31 of `JobsTab.tsx`. Predicted: the third case fails at its S-7 expectation, and J-R1 fails.
     - M-S7b: give `jobsFrom` the predicate `() => true` at `App.tsx` line 2793. Predicted: the third case fails at "no scan row", and J-A1 fails at "the row is gone".
4. **J-A2's recorded mutation is observed again at the round's head** (ADV-2026-12-13-11 item 4). Until then, no record calls the observation of 12f326aa an observation of these bodies.
   - Predicted: the first case fails at "ended removes the row"; the second case fails at its count after `one` ends; the third case fails at its count after both runs end.
5. **E-4** (class 9; J-A2's second case, lines 314 to 328).
   - While both rows stand, the case presses the first export row's Cancel and expects `one.cancels()` 1 and `two.cancels()` 0. This check pins report order.
   - After `one` ends, it presses the surviving row's Cancel and expects `two.cancels()` 1 and `one.cancels()` still 1.
   - Mutations:
     - M-E4a: in `App.tsx` line 1389, invert the append to a prepend. Predicted: fails at `one.cancels()` 1 of the first press.
     - M-E4b: in `App.tsx` line 1399, invert `job.id !== id` to `===`. Predicted: the first case fails at "ended removes the row", and the second case fails at `two.cancels()` 1.
6. **E-5** (class 9; a new test C-U2c in `conditions.test.ts`, in the describe block of C-U2).
   - It folds `opened(R)` and then three raises: `stream-terminal` "a", `viewport-refusal` "v" and `stream-terminal` "b". All three land on view-1. It expects the codes in the order a, v, b.
   - Mutation M-E5: remove both `urgency === 3` guards of `ordered` (lines 223 and 226). Predicted: only C-U2c fails, with the order a, b, v.
   - This mutation changes two conditions, not one:
     - line 223's guard alone is equivalent, since line 226 reads the map only for urgency 3;
     - line 226's guard alone already fails C-U2 at line 73.
     - The pair is the confirming read's E-5 case.
7. **J-E2 moves to main's hook and its one export command** (class 9; ADV-2026-12-13-11 item 5). This supersedes, for the round's head, H4 and §4's J-E2 row. Amendment 48 item 4's words stand as a pin at c903e6b3: they are authoritative for that head, not for the merged tree.
   - **What a run is on main:** the export command, from the Export click to its outcome, with the Save picker inside it. `runExport` reports the run before the command answers (`PublishPanel.tsx` lines 426 to 436). The host registers the run's cancel token only after the picker has answered (`commands.rs` lines 658 to 674; `publish.rs` lines 598 to 608 and 641).
   - **The hook:**
     - the dev-only hook is `publishExportWithDestination(destination, summaryDigest, scope)` (`e2e-test-surface.ts` line 153; `PublishPanel.tsx` lines 499 to 503);
     - its digest comes from `publishSummary(scope)` (line 144 of `e2e-test-surface.ts`);
     - it stands in for the picker (`commands.rs` lines 750 to 792), so a token is registered before any work.
   - **J-E2, step by step:**
     1. Open `100k-happy-path.parquet`.
     2. Wait for both hooks. A missing hook is VOID.
     3. Open the Export disclosure, and wait until its own Export button is enabled (line 666).
     4. Take `publishSummary("whole")`. An answer other than `summary` is VOID.
     5. Start `publishExportWithDestination(<scratch>, digest, "whole")` and do not await it. Keep its outcome as it settles.
     6. Show Jobs.
     7. Wait for the reading on which the Export section's own Cancel (`button.publish-preparing-cancel`) stands, or for the outcome. The section shows that Cancel only after the first progress event (lines 159 to 166 and 681), which proves the token is registered.
        - If the outcome comes first: VOID "the export ended (<status>) before its token was shown".
        - If neither comes within the bound: VOID.
     8. On that reading, check "the export row shows S-9 while the Export section's Cancel stands" (E-1). This is a FAIL when the row is absent.
     9. Count the Console's `binding_publish_cancel` rows, read as `colour.mjs` reads its rows (lines 320 to 332).
     10. Click the row's Cancel. On a failed click: VOID when the outcome has come; otherwise FAIL.
     11. Until the row leaves, check "S-11 does not show while the export runs".
     12. Check that the Console gains exactly one `binding_publish_cancel` row (E-3).
     13. Check that the export's outcome is `cancelled`.
     14. Check that the row leaves when the export ends. This is the existing check, with Amendment 48's M2 unchanged.
   - **Every place of the suite that speaks of "the prepare"** is replaced by "the export", in these places:
     - `jobs.mjs` lines 14 to 15, 133, 136 to 138, 141, 144 and 147 to 150;
     - the README's Jobs entry (item 10).
   - Mutations:
     - M-J2a: remove `App.tsx` line 1389's `setExportJobs` call. Predicted: step 8 FAILs.
     - M-J2b: the row's `cancel` becomes `() => Promise.resolve(false)` at line 1389. Predicted: steps 11, 12 and 13 FAIL.
     - M-J2c: the row's `cancel` becomes `() => Promise.resolve(true)` at line 1389. Predicted: steps 12 and 13 FAIL, and step 11 passes. This is E-3's own case.
8. **E-1** (class 9).
   - **The clause proposed in place of "the prepare's outcome is consulted before 'too quick to cancel' is chosen":** the export command's outcome, and whether the Export section's own Cancel had stood, are consulted before "the export ended first" is chosen.
   - **`showJobs`** (lines 99 to 104):
     - after Activity opens, it waits within a bound for `#activity-tab-jobs`;
     - if the tab is absent, it records FAIL "Activity lists the Jobs tab" and ends the run with exit 1;
     - if Activity does not open, the run is VOID.
     - Mutation M-T: delete line 47 of `contributions.ts`. Predicted: that check FAILs in J-E1.
   - **J-E1's standing step** (lines 117 to 118):
     - it waits for `button.filter-cancel` alone, and is VOID if that button never stands;
     - on that same reading, it checks "the Jobs scan row shows S-8 and its Cancel".
     - Both elements render from one `scanState` in one commit (`FilterPanel.tsx` line 125 with `App.tsx` line 2508; `App.tsx` line 2793).
     - Mutations:
       - M-R1: the predicate `() => false` at line 2793. Predicted: that check FAILs; today the run is VOID.
       - M-R2: remove `className="jobs-cancel"` at `JobsTab.tsx` line 37. Predicted: that check FAILs.
   - **J-E1's click catch** (lines 119 to 121):
     - it reads once after a failed click;
     - FAIL while `button.filter-cancel` still stands, VOID when it is gone.
     - This branch has no deterministic mutation of its own (finding 6).
   - **Where the suite cannot tell the cause** (VOID stays):
     - a scan never seen in flight;
     - an export that ended before its token was shown;
     - a hook or a precondition that is absent.
9. **E-2: declared, not told apart.**
   - Both endings leave the same page: the scan row and `button.filter-cancel` both go when `isScanInFlight` turns false. That happens on `relinquishFill` (`App.tsx` line 2427; `candidateArmSession.ts` line 1936) and on the scan's own end (line 1545).
   - The relinquished statement is emitted only after `relinquishFill` (lines 1941 and 1495). Its one product caller is `handleCancelScan` (`App.tsx` lines 2374 and 2427). J-E1's next check reads it.
   - The words are in item 10.
10. **The README's Jobs entry** (`frontends/shell/e2e/README.md`). The worker's words, not the advisor's or the human's.
    - Old, line 997, verbatim:
      `e2e/jobs.mjs` (J-E1, J-E2) runs on the shipped candidate arm: it reads `getResidencyArm()` back as `candidate` before the first open and never sets the arm. It reads the Jobs words by name from `src/jobs/jobs.ts`. J-E1 opens `slow-filter-scan.parquet`, waits for the first look to settle and applies the slow predicate through the Filter panel (as `filter-panel.mjs`'s FIND' does), then checks that the Jobs scan row and `button.filter-cancel` stand; it clicks Cancel in Jobs and checks that the row and `button.filter-cancel` are gone, that `.residency-status` is the owner's relinquished statement, and that `.scan-incomplete` stays absent over a bounded window. J-E2 opens `100k-happy-path.parquet`, starts a prepare through `publishPrepareWithDestination` without waiting for it, and checks that the export row stands; it clicks Cancel and checks that S-11 shows with Cancel offered again, and that the row leaves when the prepare ends. It exits 0 when all checks pass, 1 when one fails, and 2 when the run is VOID (the arm, a fixture, a row never standing or gone before its Cancel click, or any other wait that timed out) and no check has failed; a wait after a Cancel click that times out, and a check that failed before a VOID, is a failure, exit 1.
    - New:
      `e2e/jobs.mjs` (J-E1, J-E2) runs on the shipped candidate arm: it reads `getResidencyArm()` back as `candidate` before the first open and never sets the arm. It reads the Jobs words by name from `src/jobs/jobs.ts`, and checks that Activity lists the Jobs tab. J-E1 opens `slow-filter-scan.parquet`, waits for the first look to settle and applies the slow predicate through the Filter panel (as `filter-panel.mjs`'s FIND' does), then checks, on the reading where `button.filter-cancel` first stands, that the Jobs scan row stands with its Cancel; it clicks Cancel in Jobs and checks that the row and `button.filter-cancel` are gone, that `.residency-status` is the owner's relinquished statement, and that `.scan-incomplete` stays absent over a bounded window. J-E2 opens `100k-happy-path.parquet`, opens the Export section, takes the summary through `publishSummary` and starts the export through `publishExportWithDestination` without waiting for it; on the reading where the Export section's own Cancel first stands (it is shown only once the export's first progress event has arrived), it checks that the export row stands; it clicks Cancel in the row and checks that `Nothing was cancelled.` does not show while the export runs, that the Console gains one `binding_publish_cancel` row, that the export's outcome is `cancelled`, and that the row leaves when the export ends. It exits 0 when all checks pass, 1 when one fails, and 2 when the run is VOID (the arm, a fixture, a hook, a scan never seen in flight, an export that ended before its Cancel could be pressed, or any other wait that timed out) and no check has failed; a Jobs tab or row that never appears while its job runs, a wait after a Cancel click that times out, and a check that failed before a VOID, is a failure, exit 1.
    - Old, line 999, verbatim:
      **What it proves not.** Any docs/08 figure, macOS or Linux, another file, a timing, or a Cancel that reaches a running export (the prepare answers false: H4).
    - New:
      **What it proves not.** Any docs/08 figure, macOS or Linux, another file, a timing, the native Save picker, or a Cancel pressed while the Save picker is open (the run has no cancel token then, so the row shows `Nothing was cancelled.`). J-E1's check that the row and `button.filter-cancel` are gone also passes when the scan ends by itself before the Cancel takes effect: both endings leave the same page, and J-E1's next check, the relinquished statement, which only a scan Cancel produces, tells them apart.
11. **D-3** (the walkthrough, Part AF). The worker's draft for sight (line 2121), not the human's words.
    - Old, line 2119, verbatim: `## Part AF — one place for what needs attention: the strip shows the most urgent, the Problems tab lists the rest, Dismiss ends one, and a new open ends them all (shell-migration-milestone-5, PR A)`
    - New: `## Part AF — one place for what needs attention: the strip shows the most urgent, the Problems tab lists the rest, Dismiss ends one, and a new open ends them all (shell-migration-milestone-5, PR A and PR B)`
    - Old, line 2139, verbatim: `Fill in after running the rows above (the shell-migration-milestone-5 Part AF, PR A). The lines for AF4 and AF5 (PR B) come before AF6's.`
    - New: `Fill in after running the rows above (the shell-migration-milestone-5 Part AF, PR A and PR B). The lines for AF4 and AF5 (PR B) come before AF6's.`
12. **D-4** (`frontends/shell/src/conditions/conditions.ts`, a doc comment; not the human's words).
    - Old, line 217, verbatim: ` * conditions in the list), and inside a route the first raise comes first, so a save's lines keep their order and come before the reopen notices of an earlier open (Amendment 17`
    - New: ` * conditions in the list), and inside a route the first raise comes first, so a save's lines keep their order and come before the reopen notices whenever each of those was first raised before the save's lines (Amendment 17`
13. **The piece's words beside main's export** (ADV-2026-12-13-11 item 6), read clause by clause:
    - **Holds:**
      - KNOWN-LIMITATIONS item 81, and its comment's symbols;
      - item 82's text;
      - AF4, AF5 and AF6, and the result log's lines;
      - the Jobs strings S-2, S-7, S-8, S-9 and S-11, and `Cancel` and `Cancelling`.
    - **Untrue at the merged tree**, each given to the advisor with its Old and New in the findings after this block:
      - (a) item 82's source comment. The worker's and the architect's words; it names `PublishDialog.tsx` and `requestPrepareCancel`, neither of which exists.
      - (b) one clause of item 83's text. The advisor's wording (ADV-2026-11-28-07); not typed or sighted by the human, by the item's comment.
      - (c) line 50 of `jobs.ts`. The worker's words.
14. **Product code:** no executable line changes. Two comment lines in product files change: items 12 and 13 (c).
15. **Next, after the ruling:** the worker's round on the merged head, file by file:
    - `App.jobs.test.tsx`: E-4 in the second case; the third case; recorded-mutation lines.
    - `conditions.test.ts`: C-U2c and its recorded mutation.
    - `jobs.mjs`: items 7 and 8, the header lines 5 to 17 made true of them, and the `read` helper widened.
    - `e2e/README.md`: lines 997 and 999.
    - `MANUAL-WALKTHROUGH.md`: lines 2119 and 2139.
    - `conditions.ts`: line 217.
    - `jobs.ts`: line 50.
    - `KNOWN-LIMITATIONS.md`: items 82 and 83, only as the advisor rules.
    - **Mutations:**
      - each unit mutation is applied, its named set is run, the failure is recorded as a dated line with its commit, and the mutation is reverted;
      - each e2e mutation is run once by a tester, in a shared hold, and recorded with its commit in the tester's report;
      - no `verify-mutation` run is an observation.
    - **At the round's head:** the cite check, `npm run verify` and the build, green. Any §7 overrun is recorded as class 8.
    - **Then:** one narrow read by the reviewer, with one verdict and one row (ADV-2026-12-13-10 item 6); the draft pull request; one series, with `jobs` in it.

Read the last amendment first.
````

**Clause checks** (all at the read head)
- J-A2's second case keeps its first look in flight: `App.jobs.test.tsx` lines 314 to 328 deliver nothing on `st_t1`.
- The terminal clears the handle: line 1386 of `candidateArmSession.ts`.
- No plan after a `Completed` look in the harness:
  - the plan is guarded by `canvas?.shownViewportBbox?.()` (lines 1529 to 1543);
  - the stand-in lacks that method (`App.jobs.test.tsx` lines 122 to 146);
  - the method is optional on the handle (`WorkingCanvas.tsx` line 157).
- `establishGridFrame` only sets the frame: `tileViewportStreamManager.ts` lines 478 to 481.
- `syncScanLiveness` dispatches `reset` on the transition to false: `candidateArmSession.ts` lines 620 to 638.
- From `reset` to S-7: `reset` gives `idle` (`App.tsx` lines 540 to 541); `idle` is not in flight (lines 552 to 554); `jobsFrom` lists the scan only while in flight (`jobs.ts` line 42); S-7 renders on an empty list (`JobsTab.tsx` line 31).
- Append and removal of export rows: `App.tsx` lines 1389 and 1399.
- E-5:
  - the guards are at `conditions.ts` lines 223 and 226;
  - C-U2 orders two `stream-terminal` refusals (`conditions.test.ts` lines 71 to 73);
  - the routes' targets are view-1 (lines 28 to 33 and 47 to 49 of `conditions.ts`).
- One export command; the token after the picker; the e2e path:
  - `PublishPanel.tsx` lines 426 to 436, and `ExportRunEnd` at lines 32 to 34;
  - `commands.rs` lines 658 to 674 and 750 to 792;
  - `publish.rs` lines 598 to 666.
- The Export section's Cancel is shown only after the first progress event: `PublishPanel.tsx` lines 159 to 166 and 681 to 690. It is rendered only while the disclosure is open (line 526).
- The hooks: `e2e-test-surface.ts` lines 144 and 153; `PublishPanel.tsx` lines 498 to 503. `publishPrepareWithDestination` exists nowhere under `frontends/shell/src`, by grep.
- The cancel call is recorded as `binding_publish_cancel`: `client.ts` lines 101 to 104.
- FilterPanel's Cancel and the Jobs scan row come from one `scanState`: `FilterPanel.tsx` line 125; `App.tsx` lines 2508 and 2793.
- The relinquished statement is emitted only after `relinquishFill`:
  - `candidateArmSession.ts` lines 1941 and 1492 to 1495;
  - `relinquishFill`'s one product call is `App.tsx` line 2427, behind the guard at line 2374;
  - grep of non-test `src` for the callers.
- The Jobs tab entry: `contributions.ts` line 47.
- Item 82's comment names a file that is absent (the glob of `src/publish/*.tsx` gives `PublishPanel.tsx` alone) and a function that is absent: `requestPrepareCancel` is found only in `jobs.ts` line 50. The panel's own Cancel is `requestExportCancel`, `PublishPanel.tsx` lines 213 to 229.
- Reopen-notice raises: `App.tsx` lines 1309 to 1311 (`handleReopened`) and 1354 (`handleRecovered`). A re-raise keeps its `seq` (`conditions.ts` line 152).

**Findings**
1. **Evidence (suite code only; no product code).** At the merged head, J-E2 cannot run as it is written, and H4 no longer holds.
   - J-E2 waits for `publishPrepareWithDestination` (`jobs.mjs` lines 133 and 137). That hook does not exist, so J-E2 ends VOID.
   - The e2e export now registers a cancel token, so a Jobs Cancel can answer `true`.
   - Item 7 resolves this.
   - A clause of a ruled text that this makes untrue: ADV-2026-12-06-12 item 10's E-1 clause "the prepare's outcome is consulted". Item 8 proposes the clause that replaces it.
   - Amendment 48 item 4 (the advisor's words) is read as a pin at c903e6b3, not as true of the merged tree.
2. **Documentation (words only).** The source comment of KNOWN-LIMITATIONS item 82 is stale.
   - Old (a sub-line span of line 606), verbatim: ``the Export section's Cancel is in `PublishPanel` (frontends/shell/src/publish/PublishPanel.tsx; its `cancelRequested` state) while it prepares, and in `PublishDialog` (frontends/shell/src/publish/PublishDialog.tsx; its own `cancelRequested` state, the button "Cancel publish") while it executes, and the Cancel on an export's row``
   - New: ``the Export section's Cancel is in `PublishPanel` (frontends/shell/src/publish/PublishPanel.tsx; its `cancelRequested` state, the button shown once the export's first progress event has arrived, `cancelControlVisible`), and the Cancel on an export's row``
   - Old, a second span of the same line, verbatim: ``(the Export section's, while it reads Preparing, through `requestPrepareCancel` in frontends/shell/src/publish/PublishPanel.tsx;``
   - New: ``(the Export section's through `requestExportCancel` in frontends/shell/src/publish/PublishPanel.tsx;``
   - Clause check: `PublishPanel.tsx` lines 126, 164 to 166, 213 to 229 and 489 to 491. These are not the human's words.
3. **Correctness, words only** (an untrue sentence in a KNOWN-LIMITATIONS item). It is the advisor's wording, ADV-2026-11-28-07.
   - Old, a sub-line span of line 609, verbatim: `Notices are of three kinds: the ones an open of a project gives, the lines a save gives, and the notice that a step was not recorded.`
   - New: `Notices are of three kinds: the ones an open of a project or a recovered session gives, the lines a save gives, and the notice that a step was not recorded.`
   - Why: `handleRecovered` raises on the `reopen-notice` route (`App.tsx` line 1354). A Recover that finds a difference reaches that raise in ordinary use (lines 1351 to 1354).
   - I did not establish whether this predates the branch: I have no git.
   - Not established: whether a Recover with `next === null` can be made with an open on the map after a save, which would put a notice ahead of "the save's first line". I named it and did not read further.
   - The item's comment would also need `handleRecovered` among its symbols.
4. **Documentation (a comment in a product file).** `jobs.ts` line 50.
   - Old, verbatim: `` * One press of an export row's Cancel. It latches before it asks, so a second press while the first is out asks nothing (the pattern of PublishPanel's `requestPrepareCancel`).``
   - New: `` * One press of an export row's Cancel. It latches before it asks, so a second press while the first is out asks nothing (the latch-then-ask pattern of PublishPanel's own `requestExportCancel`).``
   - Clause check: `PublishPanel.tsx` lines 219 to 228. These are not the human's words.
5. **Evidence, design.** M-E5 changes two conditions, not the single line or condition that the brief's rule asks of a mutation. The reasons are in item 6 of the block. The advisor rules whether the pair stands.
6. **Evidence, design.** The new FAIL branch of J-E1's click catch has no deterministic one-line mutation.
   - A `disabled` added at `JobsTab.tsx` line 37 would make the click fail.
   - It would record FAIL only if the scan still runs 5 s after the reading, which is a run fact. It also adds an attribute, so it is neither a removal nor an inversion.
   - My proposal: keep the branch, and name it as unmutated in the closing amendment. The alternative is to drop the branch.
7. **A note on E-3's read.** The Console count assumes the Console's entries are in the DOM while Jobs is the shown tab. If they are not, the check reads 0 and FAILs. That is a false FAIL, never a false PASS.
8. **A note on records.** Items 1 and 2 cite by section. The span hashes that the architect's run part asked for (by reference and hash only) are for the custodian's filing script. I have no shell and computed none.

Ruled texts this draft makes untrue: ADV-2026-12-06-12 item 10's E-1 clause naming "the prepare's outcome" (finding 1; item 8 proposes the clause that replaces it). Amendment 48 item 4 is a pin at c903e6b3. Item 83's clause (finding 3) is the advisor's wording, and I propose its New only because ADV-2026-12-13-11 item 6 asks for it.

Files read are in D:/wt/read-m5b-1213 and D:/wt-data/m5b-mainin-1213/ref (`ruling-10.md`, `ruling-11.md`).

No call was refused.
