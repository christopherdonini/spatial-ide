# PR B of milestone 5 (shell-migration-milestone-5): Amendment 52's final text and the read of item 83, the architect's

*Filed by the custodian as received, under ADV-2026-12-13-12 items 6 and 9. The report of the architect (Opus): the final text of the form's Amendment 52 under that ruling, and a narrow read of KNOWN-LIMITATIONS item 83's four questions, read at the branch head 4e10e64d and at main 32e29e64. By the facts script its first call was at 2026-12-13T08:07:30.033Z and its last at 2026-12-13T08:14:47.865Z, on claude-opus-5-5 alone, its calls Read 56, Grep 48, Glob 4, SubagentHandback 1, none in the main checkout. Received before 2026-12-13T08:16:38Z (date -u, the hold note) and saved by the Write tool with the harness indent removed; filed below the rule byte for byte. By the custodian's script, 16 lines of the draft's fence (filed at 32e29e64) are not in the final fence and 42 lines of the final fence are not in the draft's; the report lists each change under "Where the final fence differs from the draft's fence". The amendment is not on the form at the filing (main 89a8806b).*

---

FINAL TEXT AND READ: cut/shell-migration-milestone-5-pr-b @ 4e10e64d0b94a9249e67c5415cec7976129eb554 (head 4e10e64d). No verdict: this is a final text and a narrow read. **Step 13** of J-E2 now reads: PASS on `cancelled`; FAIL on any outcome when step 12 found no call; VOID on `success` after one recorded call. The host's code allows a cancel that lands after the export's last look at its token, so the VOID stands. **Item 83:** (1) no; (2) no; (3) only the "three kinds" sentence is untrue, and finding 3's New is true as it stands; (4) no, main does the same as the branch, so I propose no node.

REPORT PATH: state/consults/gates/2026-12-13-shell-migration-milestone-5-pr-b-amendment-52-final-text-and-item-83-read-architect.md

Everything below is my own words (paraphrase) except where it is marked verbatim. Every line cited is at 4e10e64d unless a commit is named.

# PART 1: Amendment 52, the final text

````text
## Amendment 52 — 2026-12-13 — the custodian's: PR B's correction round, recorded before its code (class 9), under ADV-2026-12-06-12 items 9 to 11 and 16, ADV-2026-12-13-10 item 5, ADV-2026-12-13-11 items 4 to 6 and ADV-2026-12-13-12

*Written after PR B's outcomes were seen, against the merge of main e2777980 into c903e6b3. A line number with no commit named is at 4e10e64d, the branch's head as the round starts. Passages marked verbatim are copied by script from their files; the rest is references. Nothing above is edited.*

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
   - M-E5 stands as a pair (ADV-2026-12-13-12 item 5). It changes two conditions, not one:
     - line 223's guard alone is equivalent, since line 226 reads the map only for urgency 3;
     - line 226's guard alone already fails C-U2 at line 73.
     - The pair is the confirming read's E-5 case.
   - The recorded mutation line above C-U2c says that it changes two conditions. No record calls it a single-line mutation.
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
     13. Read the export's outcome (ADV-2026-12-13-12 item 2). When step 12 found no `binding_publish_cancel` row, this is a FAIL on any outcome. Otherwise it is a PASS on `cancelled`; on `success` after one recorded call it is VOID "the export ended before the cancel took effect"; any other outcome is a FAIL.
     14. Check that the row leaves when the export ends. This is the existing check, with Amendment 48's M2 unchanged.
   - **Why step 13 has a VOID: where the export looks at its token.**
     - A `true` answer means only that a token was found (`jobs.ts` line 51).
     - The token is registered before the export's body runs, and removed after the body returns (`publish.rs` lines 969 to 975).
     - The export looks at the token in these places:
       - in the pin, when the source is not yet pinned (`publish.rs` lines 1072 to 1077);
       - in the kernel's run: the rehash (`kernel/src/publish/mod.rs` lines 768 to 770); the stream, which is given the token (line 775); `watch.check()` (lines 761, 797, 829, 840, 867, 888 and 954); and the redaction scan's check before each staged file (line 1000; `kernel/src/bundle/redaction.rs` line 425).
     - The last look is that check before the last staged file. After it, nothing looks at the token:
       - that file's read and scan;
       - the bundle's size and its finalize (`mod.rs` lines 1017 to 1018);
       - the outcome record (`kernel/src/permission/boundary.rs` lines 434 to 459);
       - the host's `Success` (`publish.rs` lines 557 to 573);
       - the removal (`publish.rs` line 974).
     - A cancel that reaches the host in that span finds the token and answers `true` (`commands.rs` lines 696 to 702; `publish.rs` lines 900 to 909). The export then answers `success`.
     - So an export of `100k-happy-path.parquet` to a local folder can end between the click and that look. Nothing in the code excludes it, and whether a run meets it is a run fact.
     - The click's path: `JobsTab.tsx` line 20; `jobs.ts` lines 54 to 68; the run's cancel (`App.tsx` line 1389, from `PublishPanel.tsx` line 433); `client.ts` lines 101 to 104.
     - The export's path: `PublishPanel.tsx` lines 470 to 486 and 426 to 436; `commands.rs` lines 750 to 792; `publish.rs` lines 610 to 666, 961 to 976 and 438 to 591.
   - **Every place of the suite that speaks of "the prepare"** is replaced by "the export", in these places:
     - `jobs.mjs` lines 14 to 15, 133, 136 to 138, 141, 144 and 147 to 150;
     - the README's Jobs entry (item 10).
   - Mutations:
     - M-J2a: remove `App.tsx` line 1389's `setExportJobs` call. Predicted: step 8 FAILs.
     - M-J2b: the row's `cancel` becomes `() => Promise.resolve(false)` at line 1389. Predicted: steps 11 and 12 FAIL. Step 13 FAILs on any outcome, since step 12 found no call.
     - M-J2c: the row's `cancel` becomes `() => Promise.resolve(true)` at line 1389. Predicted: step 12 FAILs. Step 13 FAILs on any outcome, since step 12 found no call. Step 11 passes. This is E-3's own case.
8. **E-1** (class 9).
   - **E-1's clause, ruled (ADV-2026-12-13-12 item 1).** For the merged tree it replaces the clause of ADV-2026-12-06-12 item 10 that names the prepare's outcome. Its words, verbatim, are the ruling's fence:
     the export command's outcome, and whether the Export section's own Cancel had stood, are consulted before "the export ended first" is chosen.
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
     - **Its FAIL branch is declared unmutated, now** (ADV-2026-12-13-12 item 7):
       - it has no recorded mutation;
       - it can turn a VOID into a FAIL, and never a FAIL into a PASS;
       - no record calls it observed.
       - This is the advisor's exception to ADV-2026-12-06-12 item 10's rule that each added check has its mutation, ruled for this one branch.
   - **Where the suite cannot tell the cause** (VOID stays):
     - a scan never seen in flight;
     - an export that ended before its token was shown;
     - an export that ended in `success` after its one cancel call (step 13);
     - a hook or a precondition that is absent.
9. **E-2: declared, not told apart.**
   - Both endings leave the same page: the scan row and `button.filter-cancel` both go when `isScanInFlight` turns false. That happens on `relinquishFill` (`App.tsx` line 2427; `candidateArmSession.ts` line 1936) and on the scan's own end (line 1545).
   - The relinquished statement is emitted only after `relinquishFill` (lines 1941 and 1495). Its one product caller is `handleCancelScan` (`App.tsx` lines 2374 and 2427). J-E1's next check reads it.
   - The words are in item 10.
10. **The README's Jobs entry** (`frontends/shell/e2e/README.md`). The worker's words, not the advisor's or the human's.
    - Old, line 997, verbatim:
      `e2e/jobs.mjs` (J-E1, J-E2) runs on the shipped candidate arm: it reads `getResidencyArm()` back as `candidate` before the first open and never sets the arm. It reads the Jobs words by name from `src/jobs/jobs.ts`. J-E1 opens `slow-filter-scan.parquet`, waits for the first look to settle and applies the slow predicate through the Filter panel (as `filter-panel.mjs`'s FIND' does), then checks that the Jobs scan row and `button.filter-cancel` stand; it clicks Cancel in Jobs and checks that the row and `button.filter-cancel` are gone, that `.residency-status` is the owner's relinquished statement, and that `.scan-incomplete` stays absent over a bounded window. J-E2 opens `100k-happy-path.parquet`, starts a prepare through `publishPrepareWithDestination` without waiting for it, and checks that the export row stands; it clicks Cancel and checks that S-11 shows with Cancel offered again, and that the row leaves when the prepare ends. It exits 0 when all checks pass, 1 when one fails, and 2 when the run is VOID (the arm, a fixture, a row never standing or gone before its Cancel click, or any other wait that timed out) and no check has failed; a wait after a Cancel click that times out, and a check that failed before a VOID, is a failure, exit 1.
    - New:
      `e2e/jobs.mjs` (J-E1, J-E2) runs on the shipped candidate arm: it reads `getResidencyArm()` back as `candidate` before the first open and never sets the arm. It reads the Jobs words by name from `src/jobs/jobs.ts`, and checks that Activity lists the Jobs tab. J-E1 opens `slow-filter-scan.parquet`, waits for the first look to settle and applies the slow predicate through the Filter panel (as `filter-panel.mjs`'s FIND' does), then checks, on the reading where `button.filter-cancel` first stands, that the Jobs scan row stands with its Cancel; it clicks Cancel in Jobs and checks that the row and `button.filter-cancel` are gone, that `.residency-status` is the owner's relinquished statement, and that `.scan-incomplete` stays absent over a bounded window. J-E2 opens `100k-happy-path.parquet`, opens the Export section, takes the summary through `publishSummary` and starts the export through `publishExportWithDestination` without waiting for it; on the reading where the Export section's own Cancel first stands (it is shown only once the export's first progress event has arrived), it checks that the export row stands; it clicks Cancel in the row and checks that `Nothing was cancelled.` does not show while the export runs, that the Console gains one `binding_publish_cancel` row, that the export's outcome is `cancelled`, and that the row leaves when the export ends. It exits 0 when all checks pass, 1 when one fails, and 2 when the run is VOID (the arm, a fixture, a hook, a scan never seen in flight, an export that ended before its Cancel could be pressed, an export that ended before the cancel took effect, or any other wait that timed out) and no check has failed; a Jobs tab or row that never appears while its job runs, a wait after a Cancel click that times out, and a check that failed before a VOID, is a failure, exit 1.
    - Old, line 999, verbatim:
      **What it proves not.** Any docs/08 figure, macOS or Linux, another file, a timing, or a Cancel that reaches a running export (the prepare answers false: H4).
    - New:
      **What it proves not.** Any docs/08 figure, macOS or Linux, another file, a timing, the native Save picker, or a Cancel pressed while the Save picker is open (the run has no cancel token then, so the row shows `Nothing was cancelled.`). J-E1's check that the row and `button.filter-cancel` are gone also passes when the scan ends by itself before the Cancel takes effect: both endings leave the same page, and J-E1's next check, the relinquished statement, which only a scan Cancel produces, tells them apart. J-E1's FAIL on a failed Cancel click while `button.filter-cancel` still stands is unmutated: it has no recorded mutation and can turn a VOID into a FAIL, never a FAIL into a PASS.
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
    - **Untrue at the merged tree.** The Old and New of (a) and (c) are those of findings 2 and 4 of the architect's draft, `state/consults/gates/2026-12-13-shell-migration-milestone-5-pr-b-correction-round-amendment-architect-draft.md`, ruled in ADV-2026-12-13-12 item 4:
      - (a) item 82's source comment. The worker's and the architect's words; it names `PublishDialog.tsx` and `requestPrepareCancel`, neither of which exists.
      - (b) item 83 waits for the advisor's own ruling, which follows the architect's narrow read (ADV-2026-12-13-12 item 6). No word of item 83 changes in this amendment.
      - (c) line 50 of `jobs.ts`. The worker's words.
14. **Product code:** no executable line changes. Two comment lines in product files change: items 12 and 13 (c).
15. **Next, after the ruling:** the worker's round on the merged head, file by file:
    - `App.jobs.test.tsx`: E-4 in the second case; the third case; recorded-mutation lines.
    - `conditions.test.ts`: C-U2c and its recorded mutation.
    - `jobs.mjs`: items 7 and 8, the header lines 5 to 17 made true of them, with one clause in the header saying that J-E1's click catch FAIL branch is unmutated, as item 8 declares; and the `read` helper widened.
    - `e2e/README.md`: lines 997 and 999.
    - `MANUAL-WALKTHROUGH.md`: lines 2119 and 2139.
    - `conditions.ts`: line 217.
    - `jobs.ts`: line 50.
    - `KNOWN-LIMITATIONS.md`: item 82's source comment, as item 13 (a) gives it. Item 83 waits for the advisor's own ruling (ADV-2026-12-13-12 item 6); no word of it changes until then.
    - **Mutations:**
      - each unit mutation is applied, its named set is run, the failure is recorded as a dated line with its commit, and the mutation is reverted;
      - each e2e mutation is run once by a tester, in a shared hold, and recorded with its commit in the tester's report; the mutated builds are not kept;
      - no `verify-mutation` run is an observation.
    - **At the round's head:** the cite check, `npm run verify` and the build, green. Any §7 overrun is recorded as class 8.
    - **Then:**
      - one narrow read by the reviewer, with one verdict and one row (ADV-2026-12-13-10 item 6);
      - the draft pull request;
      - one series, with `jobs` in it. The tester's report of the series says whether the Console's rows were in the page while Jobs was shown. A FAIL of E-3's count that comes from that is a finding for the advisor (ADV-2026-12-13-12 item 8).

Read the last amendment first.
````

## Where the final fence differs from the draft's fence
- **Heading:** `<N>` is 52 and `<date>` is 2026-12-13. ADV-2026-12-13-12 is added to the "under" list. (Brief; ADV-2026-12-13-12 item 9.)
- **Italic line:** a line number with no commit named is now at 4e10e64d, not at "that merge's tree as the round starts". A test-text span on an unmerged branch is named with its commit id (Round 25 item 2). The three changed test files were rechecked; the brief's line-number bullet asks for this.
- **Item 3:** no change. Lines 219 to 222, 122 to 146 and (item 5) 314 to 328 of `App.jobs.test.tsx` hold at 4e10e64d. (Brief, last bullet.)
- **Item 6:** "This mutation changes two conditions, not one" becomes "M-E5 stands as a pair (…item 5)". One bullet is added: the recorded line says "two conditions", and no record calls it a single-line mutation. (Ruling item 5.)
- **Item 7, step 13:** rewritten as PASS, FAIL and VOID. (Ruling item 2.)
- **Item 7, new bullet "Why step 13 has a VOID":** where the token is looked at, the window after the last look, and the paths with their files and lines. (Ruling item 2.)
- **Item 7, M-J2b and M-J2c:** the step 13 predictions now give the no-call rule. The step 11 and 12 predictions are unchanged. (Ruling item 2.)
- **Item 8, E-1 clause:** the label goes from "proposed" to "ruled". The clause itself is unchanged and byte-identical to line 10 of the ruling's fence. The draft's quoted label for the old clause is replaced by a reference, because I cannot verify that quote's bytes. (Ruling item 1.)
- **Item 8, click catch:** "no deterministic mutation of its own (finding 6)" is replaced by the declaration that the branch is unmutated, with the advisor's exception. (Ruling item 7.)
- **Item 8, VOID list:** the success-after-one-call case is added. It follows from ruling item 2. Strike it if the ruling wants the README list alone.
- **Item 10, New for line 997:** "an export that ended before the cancel took effect" is added to the last sentence's VOID list. (Ruling item 2.)
- **Item 10, New for line 999:** one clause is added on J-E1's unmutated FAIL branch. (Ruling item 7.)
- **Item 13, lead sentence:** "in the findings after this block" becomes a reference to the draft's findings 2 and 4, as ruled. "After this block" would be false in the form. (Ruling item 4.)
- **Item 13 (b):** item 83 now waits for the advisor's own ruling, and no word of it changes. (Ruling item 6.)
- **Item 15, `jobs.mjs`:** the header clause on the unmutated branch is added. (Ruling item 7.)
- **Item 15, `KNOWN-LIMITATIONS.md`:** the bullet now names item 82's comment, and says item 83 waits. (Ruling items 4 and 6.)
- **Item 15, mutations:** "the mutated builds are not kept" is added. (Ruling item 8.)
- **Item 15, "Then":** the series' tester report answers finding 7's question. (Ruling item 8.)

## Clause checks of the new sentences about the code
- **"A true answer means only that a token was found":** line 51 of `frontends/shell/src/jobs/jobs.ts`. The host side is lines 898 to 909 of `frontends/shell/src-tauri/src/publish.rs`: `cancel` answers true whenever the key is present.
- **"Registered before the body, removed after it":** lines 969 to 975 of `publish.rs` (`run_exclusive`). `run_export` calls it at line 641.
- **The pin's look:** lines 1067 to 1077 of `publish.rs`. A pinned source returns at line 1073 without looking.
- **The kernel's looks:**
  - in `kernel/src/publish/mod.rs`: `watch.check()` at lines 761, 797, 829, 840, 867, 888 and 954; the rehash at lines 768 to 770; the stream given the token at line 775; the redaction scan's check at line 1000;
  - `kernel/src/bundle/redaction.rs` lines 386 to 397, and line 425 (`before_each_file()?`, before each file);
  - `CancelWatch::check` is at lines 1059 to 1065 of `mod.rs`.
- **"After the last look nothing looks at the token":**
  - `mod.rs` lines 1017 to 1032;
  - `kernel/src/permission/boundary.rs` lines 431 to 462: the outcome record reads no token;
  - `publish.rs` lines 557 to 573 and 973 to 975.
  - The one check after line 1000 is `page_current`, at lines 644 to 647 of `publish.rs`, and it runs before the body's work, not after.
- **The e2e command registers before any work and has no picker:** `commands.rs` lines 763 to 792.
- **The click's path:**
  - `JobsTab.tsx` line 20;
  - `jobs.ts` lines 54 to 68;
  - `App.tsx` line 1389, where the row's cancel is `report.cancel`;
  - `PublishPanel.tsx` line 433, where `report.cancel` is `publishCancel(prepareCancelKey(datasetHandle))`;
  - `client.ts` lines 101 to 104, the Console row `binding_publish_cancel` and the invoke;
  - `commands.rs` lines 696 to 702.
- **M-J2b and M-J2c make no call:** the only writer of the `binding_publish_cancel` Console row on this path is `publishCancel` (`client.ts` line 102). Both mutated cancels replace the call at `App.tsx` line 1389, so step 12 counts zero.
- **"The FAIL branch can turn a VOID into a FAIL, never a FAIL into a PASS":** today every failed click throws `Void` (`jobs.mjs` lines 119 to 121). The new branch only replaces that VOID with a FAIL, and records no PASS.
- **The outcome names:** `success` and `cancelled` are at lines 43 and 60 of `frontends/shell/src/publish/types.ts`. `succeeded-unaudited` (line 57) is not a success by the host's own doc (`publish.rs` lines 384 to 386), so step 13 FAILs on it. I read "a success" in ruling item 2 as `success` alone; the advisor may rule otherwise.

## Note on step 11 (not in the fence; for the advisor and the series)
Step 11 can give a false FAIL in one narrow case.
- **How it happens:** the click's cancel reaches the host after the removal (`publish.rs` line 974) and its `false` answer reaches the page before the export's outcome. S-11 then shows on a standing row (`jobs.ts` line 67; `JobsTab.tsx` line 23) until `ended` removes the row (`App.tsx` lines 1394 to 1399).
- **How it looks in a run:** a FAIL at step 11 together with a VOID at step 13.
- **Why it does not block:** the case needs timing inside one request round trip. I name it so that the tester's report reads a step-11 FAIL with step 13's outcome. Ruling item 2 does not reach it.

# PART 2: item 83, a narrow read (no verdict, no row)

**A correction to the ruling's description, for the advisor.** A raise of a standing key does not replace the text shown.
- It keeps `first`, sets `latest` and adds one to `occurrences` (`conditions.ts` line 152).
- The view then shows `first`, the S-5 line, and `latest` after it (`ConditionView.tsx` lines 33 to 44).
- The place is kept, because `seq` is unchanged.

**1. A Recover with a difference, on an open whose reopen's first notice still stands: no, not in ordinary use.**
- **The project's record arm** (the offer at `App.tsx` line 2473, with `projectDataset` set by `handleReopened` at line 1312) never carries a check:
  - `admitRecovered` returns `applied` with `check: null` (line 76 of `frontends/shell/src/project/RecoveryOffer.tsx`);
  - that arm calls `onRecovered` only for `applied` (lines 183 to 184);
  - so `handleRecovered` returns at `App.tsx` line 1352, before the raise at line 1354.
- **The only arm with a check is the earlier run's list** (`App.tsx` line 2472; `RecoveryOffer.tsx` lines 79 and 199). Its Recover makes a new open:
  - the kernel mints a fresh random handle for it (`kernel/src/recovery.rs` line 1092; `kernel/src/skp.rs` line 1237; `protocol/skp/src/v0/handles.rs` lines 19 to 23);
  - `handleRecovered` calls `handleAdmitted(next)` at line 1332, before the raise;
  - that dispatches `opened` (line 1267), which ends every condition of another generation, the reopen's notices included (`conditions.ts` line 186);
  - so the raise at line 1354 meets no standing condition of its key, and adds a new one (`conditions.ts` lines 142 to 169).
- **What the strip and Problems show:** the R-S4 notice as the new open's one `reopen-notice` condition, with no S-5 line. Only that open's own conditions stand beside it, ordered by `ordered` (lines 220 to 227).

**2. The same after a save: no.**
- The save's lines are a different route (`save-notice`), so they are never the same key.
- **On the project's record arm:** still no raise. The save's lines keep the top unless a refusal stands. A recovered filter's refusal is one such refusal, through `reportViewportOutcome` (`App.tsx` line 1348), and item 83 already says what happens then.
- **On the list arm:** the `opened` at line 1267 ends the save's lines with the rest of the old open.

**3. Which sentences of item 83 are untrue in each case.**
- **The replacement:** in neither case does it make a sentence untrue, because it cannot happen.
- **"After a save the strip shows the save's first line":** this holds against a Recover. The project-record arm raises no notice, and the list arm's notice is raised at its own open, before any save on it.
- **The one untrue sentence is the same in both cases.** It is finding 3's sentence: the "three kinds" list (line 609 of `KNOWN-LIMITATIONS.md`). It leaves out the notice that a Recover from the earlier run's list gives, which is raised on the `reopen-notice` route (`App.tsx` line 1354).
- **Finding 3's New is true as it stands.** Its words are "the ones an open of a project or a recovered session gives". Each reading of that phrase is true:
  - a Recover that opens a file can give the R-S4 notice (`App.tsx` lines 1351 to 1354);
  - the phrase does not say that every Recover gives one, and the project's record arm gives none.
- **Whose words the Old are:** the advisor's wording (ADV-2026-11-28-07 item 2), not the human's, by the item's comment (line 610).
- **The comment:** if the advisor adopts the New, the comment's clause "the first raised once for each notice of a reopen" would also need `handleRecovered`'s one raise.

**4. Main alone: no; it does not show the replacement either.** At 32e29e64 the code is the same:
- `App.tsx` line 1264 (`opened`), lines 1329, 1349 and 1351 (in `handleRecovered`) of `D:/wt/read-1212ca/frontends/shell/src/App.tsx`;
- `RecoveryOffer.tsx` lines 76, 183 to 184 and 199;
- `conditions.ts` lines 151 to 153 and 184 to 186.

So I propose no node.

Files read: the ruling and the draft under D:/wt-data/m5b-mainin-1213 (`ref/ruling-12.md`, `cust/round-amendment-architect-draft.md`); D:/wt/read-m5b-1213 (`frontends/shell/src-tauri/src/commands.rs`, `publish.rs`; `kernel/src/publish/mod.rs`, `kernel/src/permission/boundary.rs`, `kernel/src/bundle/redaction.rs`, `kernel/src/skp.rs`; `protocol/skp/src/v0/handles.rs`; `frontends/shell/src/App.tsx`, `App.jobs.test.tsx`, `jobs/jobs.ts`, `jobs/JobsTab.tsx`, `publish/PublishPanel.tsx`, `publish/client.ts`, `conditions/conditions.ts`, `conditions/ConditionView.tsx`, `conditions/conditions.test.ts`, `project/RecoveryOffer.tsx`, `e2e/jobs.mjs`; `KNOWN-LIMITATIONS.md`; the form's amendment headings); and D:/wt/read-1212ca (`App.tsx`, `RecoveryOffer.tsx`, `conditions.ts`).

No call was refused.
