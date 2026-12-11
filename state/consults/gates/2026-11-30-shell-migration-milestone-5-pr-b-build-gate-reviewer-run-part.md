*Filed by the custodian: the hand-back of the reviewer's build gate of milestone 5's PR B, its run part (ADV-2026-11-27-42 item 6; the form's Amendment 19 item 5 and Amendment 45 item 2), at c903e6b359c9877d22825530daf95a15ab8babc3, the merge commit that took PR A's head 260d81f1 in, read in D:/wt/m5b and at main e2c19ef36bca874fa765238daf222d6ad0c0cc67 in the read checkout D:/wt/read-1130g. Its read part is filed at `state/consults/gates/2026-11-28-shell-migration-milestone-5-pr-b-build-gate-reviewer-read-part.md`. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-11-30T22:08:41Z and its hand-back was received before 2026-11-30T22:23:18Z (date -u, the hold note). By the facts script, its records run from 2026-11-30T22:08:34Z to 2026-11-30T22:16:24Z, 111 on claude-opus-5-5; its calls: Bash 106, Read 16, Grep 2, SubagentHandback 1; 53 of its calls name the main checkout only as the shell's starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 24067 bytes, sha256 3197b3c3f3ec6642a0d077f3a3e2d472b2ad658e69782a89a659f0e0d3bffc20. Its words are the reviewer's.*

---

RUN PART: PR B at c903e6b3 (reviewer): PASS WITH NOTES; merge PR B's diff unchanged; series 24 of 26 green at both; instruments ran (debug-session and residency-harness, exit 0 at both heads, not counted green); jobs J-E1 as §4 with Amendment 15 item 7, J-E2 as §3 and H4; I3 none; AF2/AF3a all hold (none contradicted; 4 clauses not shown or shown only in part); posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 2 — cut/shell-migration-milestone-5-pr-b @ c903e6b359c9877d22825530daf95a15ab8babc3

**What I read, and where**
- **Head.** D:/wt/m5b: HEAD c903e6b359c9877d22825530daf95a15ab8babc3 and `git status --porcelain` empty, at the start and at the end.
- **Records.** D:/wt/read-1130g at main e2c19ef36bca874fa765238daf222d6ad0c0cc67. I read Amendments 45 back to 43, then 15 to 23, §0.4, §3, §4, §5, §7, §9, and Amendment 2's J-E1, H6 and §3 rows. I also read my read part, the four worker reports, the head series report with its filing note, PR A's head series run part, and the rulings named in the brief. The rulings are the advisor's, under the delegation of 2026-11-13.
- **Locators.** All three match git: 106453 bytes / 07d526ad…d598, 107069 bytes / a0b6747a…a5d6, and the 19-line numstat (diff rc 0).
- **What I ran.** Nothing heavy: no hold, build, test or mutation. My logs are in D:/wt-data/m5b/rp-1130, rp-01 to rp-13, plus their scripts (rp-*.cjs).
- **Disclosure.** Once I ran `git merge-tree --write-tree 2aa41daf 260d81f1`, to compare with git's own merge. That writes tree objects into the repository's object store. It changes no ref, index or working file, and the porcelain stayed empty. No other git write was made.
- **Quotes.** Every quote below is byte-copied from a log or a file and marked as such. Everything else is paraphrase.

## 1. The commits since my read part
**4195e92c (my read part's E-1 and D-2) holds those pairs and nothing else.**
- It touches three files: KNOWN-LIMITATIONS.md, e2e/README.md and e2e/jobs.mjs, 4+/4−.
- I took the four Old/New pairs from my read part's lines 208-213 and 225-226 on main. Each Old stood once at 42859420, and each New 0 times. With the four pairs applied, each of the three files equals 4195e92c byte for byte (rp-01). `git diff --name-only 42859420 4195e92c` lists only those three files.
- **The narrow read (Amendment 23 item 2).** The one code line is `frontends/shell/e2e/jobs.mjs:185` at c903e6b3; :16 is a comment. Verbatim at the head: `  if (voided) { console.log(`\nVOID  ${voided} -- not a PASS (checks recorded before it: ${results.length})`); if (results.every((r) => r.ok)) process.exit(2); }`
  - Read against :186-189: a VOID with every recorded check passing (or with none recorded) still exits 2. A VOID after a FAIL falls through to `failed.length` and exits 1. A run with no VOID is unchanged.
- **Did the series run of `jobs` exercise the line?** It reached line 185, but `voided` was null (hs-20-jobs.log ends `==== 7/7 PASS ====`, rc=0). So the changed inner clause never ran.
- **No heavy run follows from it.** The line is e2e test code. No vitest case of PR B's bears on it, and none of my read part's mutations reaches it. J-E1's own mutation is e2e, and the brief forbids starting a suite.

**2aa41daf changes item 83 and nothing else.**
- It touches KNOWN-LIMITATIONS.md alone, 2+/2−: item 83's text line and its source comment.
- The fence of ADV-2026-11-28-07 item 2, with `NN.` set to `83.`, is 1019 bytes with sha256 7002d50e2593f2a4b59b986f755405b98bcd3e1578a22f7b0d24bc9abab90521. It stands exactly once in KNOWN-LIMITATIONS.md at 2aa41daf and at c903e6b3, and a comment follows it (rp-02). So the text equals the fence byte for byte.
- The comment's added symbols are correct at the head:
  - `raise` has its cap at `conditions.ts:155` (`declaration.urgency > 1 && keptForCap(state) >= CONDITIONS_MAX - 1` → `notKept + 1`);
  - `attentionOthers={attention === null ? 0 : attention.others}` is at App.tsx:2346, over `visibleConditions` (:939), which Problems is also given (:2688).

## 2. The narrow read of the merge (ADV-2026-11-30-16 item 1)
**Comparing the two locator diffs file by file (rp-04):**
- 17 of the 19 file sections are byte-identical.
- The two that differ are MANUAL-WALKTHROUGH.md and e2e/README.md. In both, every `+`/`−` line is identical; only the `index` lines and context lines differ.
- The total size differs by 616 bytes. These are the hunks that differ:
  - **Walkthrough, the hunk `@@ -2084,11 +2084,13 @@`:** context line 0 is AF2 and context line 2 is AF3a. Before the merge they are d6c2daf6's rows; after it they are 260d81f1's rows, which begin `| AF2 | In the Inspector's Filter section, click **Clear**.` (verbatim). The index changes from `6b46675d..e6d3027e` to `0172f84e..93c1bdda`.
  - **README, the hunk `@@ -933,3 +933,15 @@`:** context line 0 becomes 260d81f1's line, which begins `Each exits 0 when all checks pass, 1 when one fails (step 4's wait for the old conditions to go included), and 2 when the run is VOID: the arm, the fixture, any other wait that timed out,` (verbatim). The index changes from `04a9c211..61d1b39e` to `32fea37b..fd5cbd9a`.
- **Where these come from:** 260d81f1's five files, and the one resolution ADV-2026-11-30-18 item 1 rules. Nothing else changed:
  - the `+`/`−` lines of `git diff 2aa41daf c903e6b3` equal those of `git diff d6c2daf6 260d81f1` (160 lines, cmp equal, rp-06);
  - the conditions suites and App.test.ts at c903e6b3 are 260d81f1's blobs;
  - git's own merge conflicts only in the walkthrough (stages 1-3).
- **Rows (ADV-2026-11-30-18 item 3), checked by script (rp-05):**
  - AF2 and AF3a equal 260d81f1's rows byte for byte, and AF4, AF5 and AF6 equal 2aa41daf's.
  - AF0, AF0a, AF1 and AF3 equal the rows at both commits.
  - Every non-row line of Part AF equals 2aa41daf's.
  - The whole file at c903e6b3 equals 2aa41daf's file with AF2 and AF3a taken from 260d81f1. So there is no hand-made line.
- **§7 at c903e6b3, by §7's command with `<base>` 260d81f1 (rp-07):** 16 files, 1,032 added and 76 deleted, so **1,108**, the same as before the merge. These are the rows:

| Row | Lines | Ceiling |
|---|---|---|
| jobs.ts | 68 | 120 |
| JobsTab.tsx | 47 | 170 |
| **App.tsx** | **155** | **150: over, class 8** (Amendment 15 item 8) |
| contributions.ts | 2 | 5 |
| surfaceRegistry.ts | 2 | 6 |
| styles.css | 23 | 40 |
| package.json | 1 | 1 |
| jobs.test.ts | 95 | 260 |
| JobsTab.test.tsx | 126 | 230 |
| App.jobs.test.tsx | 329 | 400 |
| jobs.mjs | 192 | 480 |

- Amendment 15 item 5's two files (StudioLayout.test.tsx 5, App.table.test.tsx 2) make 7 against 0, which is class 8.
- Amendment 16 item 3's three files make 61 (15, 23 and 23). They have no ceiling of their own and are not class 8 (Amendment 17 D-2).
- The whole is 1,108, under the bound of 1,950.
- Records, outside the count: KNOWN-LIMITATIONS 11 of 50, walkthrough 12 of 120, README 12 of 40.
- The lock diff is 0 bytes.

## 3. The head series against PR B's base record
**Per suite, from the logs.** The base is PR A's head series (D:/wt-data/m5a/hs-1130); the head is this series (D:/wt-data/m5b/hs-1130). Every rc file reads rc=0 at both: the base's `suite rc=0`, the head's `rc=0`. In every pair the step keys are identical, with no FAIL line (rp-09).

| # | Suite | Base / head log | Result at base / at head |
|---|---|---|---|
| 1 | admission-remediation | hs-11 / hs-09 | 11 steps PASS / same |
| 2 | attributes | hs-12 / hs-10 | `[attributes] 2 PASS, 0 FAIL: PA-E1=PASS PA-E3=PASS` / same |
| 3 | colour | hs-13 / hs-11 | PB-E1 to PB-E5 PASS / same |
| 4 | command-bar | hs-14 / hs-12 | 14 steps + FIXTURES PASS / same |
| 5 | console | hs-15 / hs-15 | PASS, MEASURE' SKIP / same |
| 6 | export-view | hs-17 / hs-17 | `[export-view] 4 PASS, 0 FAIL: …` / same |
| 7 | filter | hs-18 / hs-18 | OPEN, FILTER', REFUSED' PASS / same |
| 8 | filter-panel | hs-19 / hs-19 | 5 PASS / same |
| 9 | layout | hs-20 / hs-21 | all PASS / same |
| 10 | open-fills-fit-view | hs-21 / hs-22 | `==== 4/4 PASS ====` / same |
| 11 | pan-anchor | hs-22 / hs-23 | `==== 16/16 PASS ====` / same |
| 12 | project | hs-23 / hs-24 | 12 PASS / same |
| 13 | publish | hs-24 / hs-25 | PASS, EXPIRED' SKIP / same |
| 14 | recentre-crossing | hs-25 / hs-26 | `==== 6/6 PASS ====` / same |
| 15 | recording | hs-26 / hs-27 | 5 PASS / same |
| 16 | refusal-contract-baseline | hs-27 / hs-28 | OVERCEIL', REOPEN', SLOW'/CANCEL' PASS / same |
| 17 | regression | hs-28 / hs-29 | PASS, NET' INFO / same |
| 18 | reopen | hs-29 / hs-30 | R1 to R10, E-CHANGED PASS / same |
| 19 | second-open | hs-31 / hs-32 | E-SECOND, E-CRASH-UNLOCK PASS / same |
| 20 | selection | hs-32 / hs-33 | `[selection] 18 PASS, 0 FAIL`, EXPORT-TODAY SKIP / same |
| 21 | source-changed | hs-33 / hs-34 | S1 to S5c + fixture-integrity PASS / same |
| 22 | source-watch-idle | hs-34 / hs-35 | W1 to F3 + fixture-integrity PASS / same |
| 23 | style | hs-35 / hs-36 | 6 PASS / same |
| 24 | table | hs-36 / hs-37 | `[table] 4 PASS, 0 FAIL: PC-E1=PASS PC-E2=PASS PC-E3=PASS PC-E4=PASS` / same |

**The two instruments, apart from the suites and not counted green.**
- debug-session ran at both heads (base hs-16 / head hs-16) and exited 0 at both. Both logs show the same `Errors observed: 1` (a 404) and end on the `stays RUNNING` line.
- residency-harness ran at both (base hs-30 / head hs-31) and exited 0 at both. Both logs end on the `Evidence file:` / `stays RUNNING` lines.

**`colour-refill` was not run** at either head (ADV-2026-11-30-16 item 4).

**`table` ran with the cited oracle.**
- PC-E1 prints, verbatim, `(oracle [402, 392, 389, 421])` (hs-37 line 7). This equals `zone_counts=[402, 392, 389, 421]` in the oracle file's line 44 on main.
- The suite's own check prints, verbatim, `[table] fixtures hash-identical before and after: filter-zoned.parquet 92ed800ccbcc` (line 15).
- The full sha256 92ed800c…6e46 stands in hs-01-before.txt and hs-38-fixtures-after.txt.
- But no file in hs-1130 records the separate full-hash read right before `table` that the report states (see D-2).

**The two conditions suites against C-E1 and C-E2 at 4caf319d.**
- The step lines L4 to L15 and the summary line L20 are byte-identical across each pair: ce-05 / hs-14 for C-E1, and ce-06 / hs-13 for C-E2. Each reads `==== 12/12 PASS ====`.
- Only the copy paths, the PIDs, the render-trace names and the session-log names differ (lines 1-3 and 16-18).

**`jobs` (hs-20-jobs.log, verbatim line numbers).** Before any step line can print, `run()` reads the arm back as candidate (it throws a VOID otherwise), and `openFixture` admits the file and waits for the settle (VOID otherwise). No VOID occurred.
- **J-E1, as §4's row from Amendment 2 with Amendment 15 item 7's start** (the Filter panel's slow predicate in place of the pan):
  - L3 `PASS  J-E1: the Jobs scan row shows S-8, and FilterPanel's Cancel stands  ::  "Loading the map's featuresCancel"` — the row and `button.filter-cancel` stand.
  - L4 `PASS  J-E1: the row and button.filter-cancel are gone  ::  row null, filter-cancel false`
  - L5 `PASS  J-E1: .residency-status is the owner's relinquished statement  ::  "Filling stopped — showing 0 features already loaded; the rest of this view was not loaded."` — this is `relinquishedText`, residencyStatus.ts:462-463 at the head.
  - L6 `PASS  J-E1: .scan-incomplete stays absent over the settle window  ::  3000ms window, present false`
  - The cancel reached the owner: session log hs-20-session L22 reads `untiled-stream-relinquish-cancelled initial-untiled-look sh_d1738ccd4e482f4d5bd297b3b2606e80: cancelled by the scoped relief lever` (verbatim prefix).
  - That stream was the filter's untiled look, not a tile fill. So §3's "during a tile fill … (H6)" did not run, as Amendment 15 item 7 declares. H6 is neither confirmed nor refuted.
- **J-E2, as §3 and H4:**
  - L7 `PASS  J-E2: the export row shows S-9  ::  "Export interactive mapCancel"`
  - L8 `PASS  J-E2: Cancel answers false: S-11 shows and Cancel is offered again (H4)  ::  {"scanRow":null,"exportRow":"Export interactive mapCancelNothing was cancelled.","exportCancel":"Cancel","exportCancelDisabled":false,…` — H4 holds.
  - L9 `PASS  J-E2: the row leaves when the prepare ends  ::  S-7 reads "No map loading or export is running."`
- The log ends L12 `==== 7/7 PASS ====`, rc=0.

**The warm-start label and suite 16's start.** Neither changes what any suite's run shows.
- **The label** comes from the warm script's own check (hs-08-warm.log), before suite 1's counted run, hs-09. hs-09's 11 steps match the base's.
- **Suite 16 (project).**
  - Its pre-check printed `PAUSE EXISTS`, `no shell exe` and `no listener` at 18:51:08Z (hs-24-pre.txt).
  - It launched its own app with a scratch store. Its new session log session-1796064684 dates from 18:51:24Z, and it ended rc=0 by 18:51:50Z.
  - Its 12 steps are identical to the base's apart from the project ids.
  - Whether the other node's run was disturbed is not this gate's to read.

## 4. Against the H rows, the declared list and I3
- **I3: none.** PR B's declared e2e list is empty (Amendment 15 item 4), and every one of the 24 suites is green at the head where the base was green.
- **No step name or verdict differs** (rp-09). After masking timings, hex ids, temp names and epochs (rp-11), the lines that still differ are recorded values inside passing steps. None is asserted beyond its PASS, and none comes from the Jobs tab or the new urgency-3 order: no suite but C-E2 reads notices, and C-E2 has one route. Byte-copied fragments, base then head:
  - **reopen:**
    - R5 `Console — 146 actions (444 dropped` / `Console — 148 actions (438 dropped`
    - R8 `Console — 164 actions (744 dropped` / `Console — 162 actions (746 dropped`
    - R10 `Console — 203 actions (1677 dropped` / `Console — 201 actions (1669 dropped`
    - These move in both directions. R6 and R9 differ only in their dropped counts.
  - **command-bar:** `Console — 256 actions (570 dropped: 545 of data requests, cancels and log lines; 25 of other entries)` / `Console — 256 actions (569 dropped: 545 of data requests, cancels and log lines; 24 of other entries)`
  - **regression K7:** `went quiet within its wait bound on 14/15 notches (last trace count 17527)` / `went quiet within its wait bound on 12/15 notches (last trace count 17295)`
  - **layout FILL:** `5 streams carrying 3877 rows` / `5 streams carrying 3072 rows`. PR A's own base-to-head moved this the other way.
  - **recentre-crossing case 2 (i):** `21 line(s), 0 origin change(s), settled true` / `20 line(s), 0 origin change(s), settled true`
  - **source-changed:** `tile-stream-mint-refused 6:14: engine.source_changed` / `tile-stream-mint-refused 6:13: engine.source_changed`
  - **Other differences:** mount-readiness waits, provenance timestamps and prepare-to-execute ms.
- **Unaccounted:** none. These are run-to-run values of the same kind PR A's run part recorded between its own base and head.

## 5. Walkthrough rows AF2 and AF3a against C-E1 (hs-14) and C-E2 (hs-13) at c903e6b3
**AF2** (baseline, C-E1):
- "After **Clear** the map is cleared and draws again until the refusal": **holds in part.**
  - The redraw to the refusal is shown: L6 `the Clear raised the same refusal again`, and a second `canvas-refusal` at hs-14-session L23 after L12.
  - "the map is cleared" is not shown.
- "the strip still shows one refusal": **holds**. L7 `refusals 1, the button null`.
- "`Raised <n> times in all. The latest:` … `<n>` is 2": **holds**. L6 `"Raised 2 times in all. The latest:"`.
- "followed by the refusal's line again": **holds**, through the same renderer's row text at L13 (`…tilingRaised 2 times in all. The latest:accepting this batch…`).
- "Problems lists one row … `Shown above in the attention strip.`": **holds**. L8.
- "a block with the code `engine.source_changed` in place of the refusal": **holds in part.**
  - The block replaces the refusal as the top: L10 `canvas-session-ended`, and L12 shows the refusal still standing.
  - The code is not shown: the suite reads classes, and hs-14-session has no `source_changed` line.
- "the button `1 more in Problems`": **holds**. L11.
- "opens Activity on the Problems tab … `Shown above…` first and then the refusal, with its `Raised` line and its **Dismiss**": **holds**. L13.
- "When the session ended on the post-check route … `2 more in Problems` … a row that begins `stream `": **not shown.** L11 records 0 stream-terminal lines.

**AF3a** (shipped arm, C-E2):
- "the strip shows `The project was saved.`": **holds.**
  - L4: the top is a `.save-notice`.
  - L6: the DOM order is SAVED then WITHHELD.
  - The strip (StudioLayout.tsx:388) comes before Activity (:449) in the DOM, so the first `.save-notice` is the strip's.
- "and the button `1 more in Problems`": **holds**. L7.
- "a block with the code `engine.source_changed`": **holds in part.**
  - The block is shown at L8.
  - The cause is at hs-13-session L55, `tile-session-ended-source-changed: engine.source_changed` (verbatim fragment).
  - The block's code text is not read by the suite.
- "the button `2 more in Problems`": **holds**. L9.
- "Problems … `Shown above…`, then `The project was saved.`, then `The session history holds no saved-here mark for this save.`": **holds**. L11 and L12.
- "neither with a Dismiss button": **holds**. L12's row texts end with the notice text, with no `Dismiss`, unlike C-E1's L13.
- "No row holds a refusal code": **holds**. L10 (`.admission-refusal-code 0`) and L12.
- "the strip is hidden and Problems reads `No problems for the dataset on the map.`": **holds**. L15, a check that tests `emptyText.includes(NO_PROBLEMS)`, rows 0 and the strip hidden (conditions.mjs:181).

No clause is contradicted, so nothing goes to the advisor (ADV-2026-11-30-18 item 4).

## 6. The branch's CI (push runs, ADV-2026-11-28-10)
`gh run list --branch cut/shell-migration-milestone-5-pr-b` (rp-12):
- At c903e6b3:
  - **Product CI — shell 46457138725: success.** Jobs `typecheck · build · vitest · cargo test` and `tauri build (NSIS, build-only, no signing)` both succeeded.
  - **Ported notices 46457138480: success.**
  - No other workflow ran.
- No pull request exists for the branch.
- Earlier runs:
  - 2aa41daf: Ported notices only, success.
  - 4195e92c: both workflows success.

## 7. The posture (ADV-2026-11-29-06)
The read covers `git diff --name-only d6c2daf6...c903e6b3`: 22 paths, which are PR B's own plus the merge's five (rp-13).
- **(a) docs/09: changes nothing.**
  - No path is under docs/, and docs/09 is unchanged (`git diff --quiet d6c2daf6 c903e6b3 -- docs/ frontends/shell/src-tauri/` rc 0).
  - The Jobs export Cancel calls the existing `report.cancel`, which is `publishCancel(prepareCancelKey(...))` at PublishPanel.tsx:405. PublishPanel.tsx is not in the diff.
  - No grant, approval or audit path is added, and the export cancel stays class 3.
  - The merge's five files are e2e suites, App.test.ts comments, the walkthrough and the README.
- **(b) ADR-019 and ADR-020: changes nothing.** No path is under protocol/, kernel/, engine/, residency/, streaming/ or skp/ (grep count 0), and no lock changes.
- **(c) What the page is allowed to call: changes nothing.**
  - No path is under src-tauri/ or capabilities/.
  - In frontends/shell/src, 0 added lines hold `invoke(`, `@tauri-apps` or `tauri::command`.
  - The three added `__SPATIAL_E2E__` lines are in App.conditions.test.tsx and App.jobs.test.tsx, and read existing hooks.
- **ADV-2026-11-27-42 item 6 still holds at c903e6b3:** PR B's Scope holds no file under `src-tauri/` or `capabilities/`, and adds no command.

## 8. The verdict: PASS WITH NOTES
**Correctness:** none.

**Evidence:** none. The merge left PR B's diff unchanged. The 24 suites are green at base and head, and the instruments ran. I3 has none. J-E1 and J-E2 ran as §4, with Amendment 15 item 7 and H4. No AF2 or AF3a clause is contradicted.

**Documentation** (must be fixed before the merge, in the closing amendment; neither correction changes code). The text belongs in an amendment not yet written, so there is no Old. These are not the human's words.
- **D-1. The closing amendment carries my read part's D-1, with the count read after the merge.** New (my proposal): "§7 at c903e6b3, by §7's command with `<base>` 260d81f1 (Amendment 17 item 3): 1,108; App.tsx 155 against 150, class 8; Amendment 15 item 5's two files 7 against 0, class 8; Amendment 16 item 3's three files 61, not class 8. verify-mutation (tool @ 7d24ed15) exited 1 with 8 MISS rows, the further cases of single-mutation rows: the tool's checklist reading, not an observation. Unobserved under their mutations: J-U1 case 1's later expectations, J-U2's rejection, J-A2's consumer release. J-E1 ran from the Filter panel's predicate (Amendment 15 item 7); H6 is neither confirmed nor refuted. jobs.mjs:185's VOID branch, changed at 4195e92c, was not reached by the head series, which recorded no VOID."
  - Clause check:
    - 1,108, 155, 7 and 61: rp-07.
    - verify-mutation: my read part, check 4.
    - The unobserved expectations: my read part, check 3.
    - H6: hs-20-session L22 shows an untiled look cancelled, not a tile fill.
    - :185: hs-20-jobs.log has no VOID line and rc=0.
- **D-2. The closing amendment should not cite an oracle-hash read that no log holds.** The tester's report says the shared copy's sha256 was read "right before `table`". hs-1130 holds no file of that read.
  - New (my proposal): "`table` ran with the oracle of state/consults/2026-11-23-console-stream-lane-e2e-tester-2-report.md lines 44-45: PC-E1 printed the oracle [402, 392, 389, 421] (hs-37 line 7); the suite's own check found filter-zoned.parquet's sha256 prefix 92ed800ccbcc before and after its run (hs-37 line 15); the full sha256 92ed800ccbcc335e9078406bc0893d5b3c375b404e7e96b36ed43c4515112e46 stands at the series' start (hs-01-before.txt) and end (hs-38-fixtures-after.txt)."
  - Clause check: each line was read in section 3.

**Notes (no finding):**
- **N-1.** The merge worker report's step 6 says the numstat against 260d81f1 has "7 files" and lists seven. By rp-07 it has 16 files, with the same 1,108. Amendment 44 carries only 1,108, which is correct. The report is filed byte for byte, so nothing is corrected.
- **N-2.** Four AF clauses are not shown, or shown only in part (section 5): AF2's "the map is cleared", AF2's code text, AF2's post-check branch, and AF3a's code text. The sitting's log is where they are seen.
- **N-3.** My one `git merge-tree --write-tree` call wrote unreferenced objects (see "What I read").

**My read part's findings and notes:**
- **Settled at the head:**
  - E-1, at 4195e92c: its pairs are byte-identical and its logic is read in section 1.
  - D-2, at 4195e92c.
  - The note for the advisor (item 83's button count): settled by ADV-2026-11-28-07 and landed at 2aa41daf, with the text equal to the fence.
- **Goes to the closing amendment:** D-1, as restated in D-1 above.

**Gate-log row (the custodian files it):** node shell-migration-milestone-5, gate reviewer, PR B's build gate run part (the attempt number is the custodian's count), verdict PASS WITH NOTES, 2026-11-30, at c903e6b359c9877d22825530daf95a15ab8babc3. Summary: the merge leaves PR B's diff unchanged (only 260d81f1's five files; AF rows EQUAL); §7 at 1,108; 24 suites green at base 260d81f1 and head; the instruments ran; C-E1 and C-E2 byte-identical to 4caf319d; J-E1 and J-E2 7/7; I3 none; AF2/AF3a none contradicted; posture changes nothing ×3; two Documentation findings (D-1, D-2).

Files:
- D:/wt-data/m5b/rp-1130/ (rp-01 to rp-13 and the rp-*.cjs scripts)
- D:/wt/m5b/frontends/shell/e2e/jobs.mjs
- D:/wt/m5b/frontends/shell/MANUAL-WALKTHROUGH.md
- D:/wt/m5b/KNOWN-LIMITATIONS.md
- D:/wt-data/m5b/hs-1130/hs-13-conditions.log, hs-14-conditions-baseline.log, hs-20-jobs.log, hs-20-session-session-1796061838.log, hs-37-table.log
- D:/wt-data/m5a/ce-1130/ce-05-conditions-baseline.log, ce-06-conditions.log
