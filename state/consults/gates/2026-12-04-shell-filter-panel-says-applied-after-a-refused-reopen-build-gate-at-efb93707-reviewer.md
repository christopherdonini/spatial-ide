# shell-filter-panel-says-applied-after-a-refused-reopen: the reviewer's build gate at efb93707 (the form's §10 item 6), the reviewer's report

*The reviewer's final message, filed by the custodian byte for byte with the two-space indent the harness adds removed (19252 bytes, sha256 6efd27b513fe64f661f8b4e48c8fe41ed867f6262ca7efa4ea2f24313299d989). It was dispatched as logged at 2026-12-04T06:51:26Z and its message was received before 2026-12-04T07:00:27Z (date -u, the hold note). By the facts script, its records from 2026-12-04T06:51:22.327Z to 2026-12-04T06:59:17.612Z, 76 on claude-opus-5-5; its calls: Bash 70, Read 14, SubagentHandback 1; of the calls the script lists as naming the main checkout, all 35 are the Bash tool's starting folder. Its D-1 went to the advisor, sent as logged at 2026-12-04T07:00:55Z; its D-2 is met by reference in the closing amendment. Nothing is changed or masked.*

---

VERDICT: PASS WITH NOTES — cut/shell-filter-panel-says-applied-after-a-refused-reopen @ efb93707f2217f026de0ee79920a4a6fe4f870a0. There are no Correctness, Evidence or Architecture findings. There are two Documentation findings (D-1 and D-2), both about words only, and each must be fixed before the merge. D-1 is the advisor's wording, not the human's, so it goes to the advisor with its Old and New.

Everything below is paraphrase unless it is marked verbatim.

## Check 1: the head (ADV-2026-12-04-12 item 3)
- Yes. `git log --oneline e36c127f..HEAD` shows exactly two commits: 94fcea74 and efb93707.
- **94fcea74** changes `frontends/shell/e2e/reopen.mjs` alone, with numstat 5 added and 0 removed. My script (v-20, run as v-21) checked it by bytes:
  - the file before the anchor line `// RECORDED MUTATIONS: …` (line 19) is equal at both commits;
  - the file after the five inserted lines is equal to the file after the anchor at e36c127f;
  - each of the five lines begins with `//`, and all of them sit before the first `import` (line 26).
  - So nothing a run executes changed.
  - The frontend build's notice check reads only the file's first 12 lines (`readHeaderWindow` in `renderer/bundle-viewer/portedNotices.mjs`). The sha256 of those lines is 596c7f7c… at both e36c127f and 94fcea74, so the build reads the same bytes.
  - `node --check` passes at the head (v-25, exit 0).
- **efb93707** changes `KNOWN-LIMITATIONS.md` alone: 2 lines in, 2 lines out.
- The porcelain is clean at the head.

## Check 2: M1's entry (ADV-2026-12-04-16 item 1)
The entry has every part the ruling lists:
- **The mutation's text:** `notAppliedToMap ? (` becomes `false ? (` in `src/filter/FilterPanel.tsx`. This is the same replacement p-49-m1-apply.mjs makes.
- **The step:** E-REFUSED.
- **The failing line:** byte-equal to the single `[E-REFUSED] FAIL` line of p-51-reopen.log, line feed included (161 bytes, sha256 a421373a…; without the line feed its sha256 begins 496b855b, as the worker's report gives). A tampered copy compared false (v-22). Verbatim, as p-51-reopen.log has it: `[E-REFUSED] FAIL (10915ms): E-REFUSED: the not-applied line reads null, expected "Saved with the project, not applied to the map: \"zone_gone\" = 'residential'"`
- **The tree's commit:** e36c127f8fd5e7fd3b668bffa10c2db2871f88ae.
- **The clause:** it says the form's row expected the failure at `.filter-active` present, while the step checks the not-applied line first.

That clause is true by `stepRefused` at the head. `shown.notApplied` is compared before `shown.applied`, and each check throws on failure. Under M1 the ternary always renders `.filter-active`, so `.filter-not-applied` is null and the first check throws.

## Check 3: the file against the fence (ADV-2026-12-04-11 item 6), by script (v-20 / v-21)
- **The fence:** the fence under item 7 of the filed ruling (at main 29580162) is 2 lines, 10859 bytes, sha256 4d5d9010ab83110828ac1d5cf5d70ebabe5afcaca985cd1c5eae90bdac8d1418 (FENCE-OK).
- **Lines 237 and 238 at the head:** each with its line feed, they are byte-equal to fence lines 1 and 2 (3566 and 7293 bytes). Their concatenation equals the fence, and neither has a CR. A tampered fence compared false.
- **Main's lines 237 and 238** hash to 8a70e7dd… and 0f93be21…, as Amendment 6 gives them.
- **Every other line:** all 567 lines are present at the head, on main and at the base. Apart from 237 and 238, 0 lines differ from main and 0 differ from the base. Main's file is byte-equal to the base's.

## Check 4: the two lines against the code and the series' runs
Each sentence and clause the ruling changed holds, except one clause of the comment's list of seven (D-1).

**The paragraph (line 237):**
- **Not-applied line instead of "Applied:".** It holds.
  - `handleReopened` writes the mark whenever `activeFilterRef.current` is not null after its branch, so a saved filter or an enabled card gives a mark.
  - App passes `notAppliedToMap` when `notAppliedMark.dataset === admitted.dataset`.
  - `FilterPanel` renders `.filter-not-applied` with the string "Saved with the project, not applied to the map: " and the predicate, in place of `.filter-active`. The two are branches of one ternary.
  - A refused first look is not an `issued` outcome. Both arms reject with the real `SkpCallError`: the baseline seam's `.then` never runs, and the doc of `startCandidateArmSession` says `reissueUnrestricted` rejects. So the mark stands.
  - Run: in p-44-reopen.log at e36c127f, E-REFUSED read the not-applied line and no Applied line, in the shipped candidate arm.
- **"with no notice about the column".** It holds. `reopenApply`'s notices (in `openProject.ts`) are the changed or relinked file notice, the lineage places, the view notice, the workspace-text notice, and the style or Colour by notice. None names a filter's column. The panel's line shows the predicate, but it is not a reopen notice, and the ruling (item 4) reads it that way.
- **After Dismiss, "the panel keeps that line until the filter is cleared or changed".** It holds. Of the three ends:
  - "another open is admitted" leaves the project, so it is outside the state the sentence describes.
  - No issued map request can carry the saved filter in this state: the recovery re-issue and the baseline pan resend it and it is refused again; the candidate pan asks for nothing while there is no frame; Colour by's refill needs a decoded batch.
  - The Table tab's scope and Colour by's wait send the view's filter, and their outcome does not end the mark.
  - So only a committed filter change ends it: an issued Apply, Clear or card change, through `commitFilterChange`.
- **The last two sentences.** They hold.
  - E-REFUSED's folder is `mk("refused")`, not a `<name>=<value>` folder, so "the app was not run on such a file" stays true.
  - What "the shell's tests run" says is met by:
    - the refusal: the strip's code `skp.filter_unknown_column` in p-44;
    - the panel's line: p-44's not-applied text, and T-R1 and T-R2;
    - the way out by Clear: after Clear neither line shows, with 71600 non-background pixels in p-44, and T-R4's Clear in the candidate arm.
  - T-R1 to T-R6 are each ✓ in p-13-vitest.log at a6078876 (1613 of 1613). `frontends/shell/src` is identical between a6078876 and the head (`git diff --quiet`, exit 0).

**The comment (line 238), four places:**
- **The opening.** It names ADV-2026-12-04-11, and "three of its sentences and three of this comment's clauses … and added this clause" matches the diff by sentence.
- **The `FilterPanel` clause.** It is true. The mark is set only in `handleReopened`. It is ended by `endMarkIssued` (the baseline seam's `.then` on `issued`, and the candidate `reissue` wrapper on `issued`), by `commitFilterChange` and by `handleAdmitted`.
- **The tests clause.** It is true. T-R1 and T-R2 exist under those names in `App.reopenNotApplied.test.tsx`, each with a first request rejected with `skp.filter_unknown_column`. E-REFUSED edits the project file by bytes (a latin1 round trip, exactly two places). "The reopen of a project saved before the fix was not run" stays true.
- **The seven matters.** All seven of §1's matters are named, in the order of §2.7. The seventh's added qualifier, "after a failed recovery", is not supported by the code: see D-1.

## Check 5: the tests, the mutations' records and §7's counts
**The tests against §4's rows (as amended):**
- T-R1 to T-R6 each assert their row.
- Both stand-ins are in shapes App calls. The candidate's `reissueUnrestricted(bbox, filter)` rejects with `SkpCallError`, as the real session does.
- Identity is read with `toBe` and `.not.toBe`.
- Note, not a finding: T-R4's Apply uses `"zone" = 'z'` where the row's example has `'a'`. The row's assertion (a valid Apply that is issued gives "Applied:" with its predicate) is met, and M4's record shows `'z'`.
- E-REFUSED matches its row and §3's route 1. The run at e36c127f is green (p-44).

**The mutation records (the build worker's report, "M1 to M6"):**
- Each mutation was applied alone at 192a8691, its focused vitest named its test and text, and it was reverted after.
- Since 192a8691, `frontends/shell/src` changed by comment lines alone (the words commit), and the test file did not change. So the records hold for the head.
- M1's run in the suite is recorded in the series report (p-51) and in the header entry. Amendment 10 item 2 records the failed prediction.
- No record calls a `verify-mutation` run an observation.

**§7, by §6's command (base to head, v-23):**

| Path | Size | Ceiling |
|---|---|---|
| App.tsx | 60 | 70 |
| FilterPanel.tsx | 16 | 25 |
| styles.css | 3 | 3 |
| App.reopenNotApplied.test.tsx | 405 | 600 |
| reopen.mjs | 67 | 90 |
| README.md (hunks at 886, 892 and 894, inside the Reopen entry) | 6 | 8 |
| KNOWN-LIMITATIONS.md (lines 237 and 238, one commit) | 4 | 6 |
| Total | 561 | 802 |
| Paths | 7, plus the P6 row after the merge | 8 |

There is no overrun, so no class 8 or class 9 record is owed.

M1 and the Applied line: the step's check that no Applied line shows was not seen to fail in the suite. Under M1, the `reopen` run at e36c127f (p-51-reopen.log) stopped at the step's first check, the not-applied line, so the Applied-line check never ran. T-R1's own mutation shows it in the unit tests, by the build worker's run at 192a8691: T-R1 went red with its two-line assertion reading the not-applied line absent and the Applied line present. That is one assertion over both lines, not a separate check of the Applied line.

## Check 6: the earlier gates' notes
- **D-1 (architect):** landed as ruled. Each of its three News stands once at the head (`grep -c -F` gives 1 for each), in `App.tsx` (the mark's doc and `handleReopened`'s doc) and in `FilterPanel.tsx` (`notAppliedToMap`'s doc).
- **D-2 (architect):** landed as ruled. The README provenance New stands once.
- **D-3 (architect):** a record matter. It is to be met by the PR body and the closing amendment, which name departure 1 by reference to the build worker's report. Neither exists yet, so it stays open for the PR.
- **E-1 (my narrow read):** closed by the rebuild.
  - p-40-before.txt shows HEAD e36c127f with a clean porcelain.
  - p-41-rc.txt reads 0 for each of the two `npm ci` runs and for `npm run build`.
  - p-41-build.log shows the prebuild running `npm run generate:notice` and writing `src/generated/NOTICE.txt`.
  - The report says HEAD was unchanged after the build.
  - Note, not a finding: p-41-times.txt holds only the start time (06:03:24Z). The end, "about 06:04:40Z", is the report's estimate, and `reopen` started at 06:04:59Z (p-44-reopen.time).

## Check 7: the posture (whole diff, base to efb93707)
Posture (a): changes nothing. I read docs/09 whole. The diff adds:
- no grant, network access, export or publish path, socket or origin handling, predicate-admission change, log line or telemetry;
- the mark is App UI state, never saved or recorded;
- the new line shows predicate text the Applied line already showed;
- E-REFUSED edits only its own scratch project file from Node.

Posture (b): changes nothing. I read the heads of ADR-019 and ADR-020. No consumer is admitted, and no ticket, attach or origin path is touched. Every request keeps its arguments and order, and the candidate wrapper returns the session's own promise.

Posture (c): changes nothing.
- The diff adds no `invoke`, no app command, no e2e hook, and no path under `src-tauri/` or `capabilities/`.
- `reopen.mjs`'s HOOKS list is unchanged. E-REFUSED uses hooks that already existed (`openPath`, `e2eSaveProjectToFolder`, `e2eOpenProjectFolder`, `capturePixels`).
- A grep of the diff's added lines for invoke, registerE2eHook, capabilit, src-tauri, fetch and WebSocket finds nothing in product code.

None of the three is "changes" or "cannot say", so nothing goes to the human on posture.

## Findings

**D-1: Documentation. Words only, in a source comment. Not the human's wording (the advisor's, ADV-2026-12-04-11 item 7). Must be fixed before the merge, or ruled by the advisor. It goes to the advisor with its Old and New, as the ruling's item 6 says.**
- **Where:** `KNOWN-LIMITATIONS.md`, item 85's source comment (line 238), the seventh matter in "That piece left these as they were".
- **What the code does:** `currentFilter = filter;` inside `reissueUnrestricted` (`candidateArmSession.ts`) is the only writer of `currentFilter`. It runs before `return issueUntiledQuery(bbox, filter)`.
  - A recovery that fails and is logged as `filter-recovery-failed` has always gone through that line with the ref's filter. In `applyFilterWith`, both the recovery and its retry reach `issueQueryRef`, then the `reissue` wrapper, then `reissueUnrestricted`; the paths that skip it return `stopped` or `session-ended` and never throw.
  - So after a failed recovery, `currentFilter` holds the ref's filter, whose predicate equals the view's filter's.
  - The worker's read, under its "Not asked, seen" note, says `currentFilter` stays the refused filter. By the code at the head and at the base, that is not so.
- **Two readings, for the advisor:**
  - By value (the predicate), the clause names a state that this route does not reach.
  - By object identity, the clause holds in the card branch, but there it holds whether or not a recovery fails.
- Nothing an operator observes depends on this. It changes no code.
- **Old** (verbatim, standing once in the file at the head): `the candidate session's currentFilter differing from the view's filter after a failed recovery.`
- **New:** `the candidate session's currentFilter, which reissueUnrestricted sets from its filter argument before that request's outcome is known.`
- **Clause check of the New:**
  - "sets from its filter argument": line `currentFilter = filter;`, the only writer.
  - "before that request's outcome is known": it runs synchronously, before `issueUntiledQuery`'s promise settles.
- The ruled fence would change by one clause. The advisor's merge check compares the file with the fence by script.

**D-2: Documentation (record). Words only. Must be fixed before the merge, by reference in the closing amendment (record cap).**
- **Where:** `state/consults/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-words-commit-worker-report.md`, its title line.
- **The defect:** the title cites the words commit's ruling as "ADV-2026-11-04-12 item 1". No ruling under that id is filed in `state/directives/` (count 0). The commit applied ADV-2026-12-04-11 item 1, as the form's Amendment 6 and Amendment 7 item 1 have it.
- **The fix:** the closing amendment names the corrected reference. The filed record is not edited.

## Files read
- **D:/wt/fpanel (at efb93707):**
  - `git diff b1b9c9ce HEAD`, whole;
  - `frontends/shell/src/App.reopenNotApplied.test.tsx`, whole;
  - `frontends/shell/src/App.tsx`: `requestViewportWithSingleRetry`, `ApplyFilterDeps`, `applyFilter`, `makeDebouncedViewportQuery`, `applyFilterWith` and `handleApplyFilter`; greps for `issueQueryRef` and `applyFilterWith`;
  - `frontends/shell/src/residency/candidateArmSession.ts`: `reissueUnrestricted`, the head doc of `startCandidateArmSession`, greps for `currentFilter`;
  - `frontends/shell/src/streaming/viewportStreamManager.ts`: `RequestOutcome`;
  - `frontends/shell/src/project/reopenNotices.ts` (exports) and `openProject.ts` (`reopenApply`'s notices), by grep;
  - `renderer/bundle-viewer/portedNotices.mjs`: `readHeaderWindow` and `isMarked`.
- **D:/wt/read-1204b (at 29580162):**
  - the form, whole;
  - rulings ADV-2026-12-04-11, -12, -14, -15 and -16, whole (14 whole, though items 5 to 7 were asked);
  - ADV-2026-11-29-06, whole;
  - the ADV-2026-12-04-01 ruling and the worker's read, by grep for currentFilter and divergence;
  - the build worker's report, the words-commit, fix-commit and M1/item-85 worker reports, the series reports at a6078876 (attempt 2) and at e36c127f;
  - the architect's build gate at e2873c29 and my narrow read at e36c127f;
  - `docs/09_Security_and_Privacy.md`, whole; the first 1500 bytes of ADR-019 and of ADR-020.
- **D:/wt-data/fpanel/port:** the listing; p-51-reopen.log (whole); p-40-before.txt (head); p-41-rc.txt, p-41-times.txt, p-41-build.sh; p-41-build.log, p-44-reopen.log and p-13-vitest.log (grep); p-44-reopen.time, p-51-reopen.time, p-13-rc.txt, p-13-time.txt; p-49-m1-apply.mjs; p-51-after-reopen.txt.
- **The harness's saved copy of my own diff output**, under `<profile>/.claude/projects/…/tool-results/` (a .txt, not a transcript).

## Commands run (each began with `cd D:/wt/fpanel && ` or `cd D:/wt/read-1204b && `)

| # | Command | Exit |
|---|---|---|
| 1 | `git -C D:/wt/fpanel` rev-parse, status, `log --oneline e36c127f..HEAD`, `log` from the base, `diff --stat`; ls of rev | 0 |
| 2 | `git diff b1b9c9ce HEAD` over the non-test paths | 0 |
| 3 | `git show` of 94fcea74 and efb93707 (stat, patch, numstat) | 0 |
| 4 | rev-parse, wc and heading grep of the form; ls of the directives and consults | 0 |
| 5 | cat of rulings 11, 12, 15 and 16, with stat and sha256sum | 0 |
| 6 | cat of ruling 14 and of ADV-2026-11-29-06 | 0 |
| 7 to 10 | cat of the build worker's report, the architect's gate, the three worker reports and the e36c127f series report | 0 each |
| 11 | cat of the attempt-2 report and of my narrow read | 0 |
| 12 | ls of the port folder; cat of p-51-reopen.log | 0 |
| 13 | write of `D:/wt-data/fpanel/rev/v-20-checks.mjs` (one Bash command) | 0 |
| 14 | `node v-20-checks.mjs` > v-21-checks.log, then `node v-20-checks.mjs --tamper` > v-22-tamper.log | 0 each |
| 15 to 20 | greps and seds of candidateArmSession.ts, viewportStreamManager.ts, App.tsx, reopenNotices.ts and openProject.ts; grep of the worker's read and ADV-2026-12-04-01 | 0 |
| 21 | §6's numstat > v-23-numstat.log; awk sum; merge-base; README hunks | 0 |
| 22 | reads of p-40, p-41, p-44 and p-51 (user name masked by sed) | 0 |
| 23 | portedNotices.mjs grep and sed; header-window sha256 at both commits | 0 |
| 24 | `git diff 192a8691 efb93707` (stat and src lines); `grep -c -F` of the D-1 and D-2 News | 0, each count 1 |
| 25 | grep for verify-mutation: in the records (form hit), then in the code (no hit) | 0, then 1 |
| 26 | cat of p-49-m1-apply.mjs and p-51-after-reopen.txt | 0 |
| 27 | docs/09 heading grep, ADR heads, scan of the diff's added lines | 0 |
| 28 | head of the words-commit report; grep and ls count for ADV-2026-11-04-12 | 1 (count 0) |
| 29 | grep of p-13-vitest.log; `git diff --quiet a6078876 efb93707 -- frontends/shell/src` | 0 |
| 30 | `node -e` Old-count > v-24-old-count.log; grep of the `currentFilter =` writers | 0 |
| 31 | `node --check frontends/shell/e2e/reopen.mjs` > v-25-node-check.log (0 bytes); status --porcelain; rev-parse | 0 |
| 32 | `git branch --show-current` | 0 |

Every node command set TMP and TEMP to D:/wt-data/fpanel/tmp. The files I wrote are in D:/wt-data/fpanel/rev: v-20 to v-25. Nothing in either checkout changed, and I made no git write. I ran no npm, npx, cargo, tauri, app, e2e suite or vitest, and used no port. No tool call was refused.

REPORT PATH: state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-build-gate-at-efb93707-reviewer.md
