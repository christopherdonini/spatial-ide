*The reviewer's gate of PR 370's correction round under Amendments 74 to 76 (PLAN node `b2-piece-1c-step-3-recovery-offer`; node:b2-piece-1c-step-3-recovery-offer@round-gate-reviewer, attempt 2 in the gate log), at the branch head `d8bde50ce0ba3779f01f61b816bbc9834ac4c8fe`: PASS WITH NOTES. By its report it ran the rows and the mutations in the piece's worktree D:/wt/recov, each in a shared hold, and read the records at main cbb00975 in D:/wt/read-1206g. Its first record is at 2026-12-06T09:17:49.975Z (the facts script). Filed by the custodian from the agent final message, received before 2026-12-06T09:29:50Z (date -u, the hold note), with the harness's two-space indent removed (24032 bytes, sha256 5dad4c4d73b3c97be55d0fd35afecfca4d188ab42fedb08ddaf64843170932a0); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T09:17:49.975Z to 2026-12-06T09:28:39.429Z, the model claude-opus-5-5 only (134 records); tool_use items Bash 130, Read 22, SubagentHandback 1 as the script counts them over the records; the script lists 65 entries against the main checkout, all 65 Bash calls whose working folder was the main checkout (via cwd). No call refused. Where its words differ from the architect's, and its D-1 and D-2, went to the advisor before this filing (ADV-2026-11-27-10 item 2); ADV-2026-12-06-36 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-36-pr-370s-round-gates-l5-not-a-departure-the-doc-comment-pair-by-one-amendment-s-15-no-further-assertion-class-9.md`) rules them: L5 is not a departure from a ruled word and the closing amendment names L5 and L8 with this report's references (item 1); the class of the form's own pairs and texts is 9 (item 4); its two notes are leads (item 5). PR 370's checks, read by the custodian at this filing: 9 of 9 pass at the head, the Windows workspace run among them. It is the gate's report; nothing in it is applied by this filing.*

---

GATE: PASS WITH NOTES — PR 370's correction round (Amendment 74 item 11 step 4), reviewer, at cut/b2-piece-1c-step-3-recovery-offer @ d8bde50ce0ba3779f01f61b816bbc9834ac4c8fe. All five rows are green at the head, and all five mutations fail their rows where the form says. I found no Correctness or Evidence finding. There are two Documentation findings (one for the advisor), and Windows CI was still running when I read it.

Head, branch and porcelain were checked at the start and at the end: d8bde50c, `cut/b2-piece-1c-step-3-recovery-offer`, empty both times. My only writes to D:/wt/recov were the five mutations, each restored by `git -C D:/wt/recov checkout -- <file>`. Records were read in D:/wt/read-1206g at main cbb00975.

## Runs

The shell holds and releases each run as in the brief. I timed each run by `date -u` in a foreground call just before and just after it. df figures are free MB.

| id | command, exactly as run (after the hold's `&&`) | bound | start → end (UTC) | exit | log (hold) | df C: before → after | df D: before → after |
|---|---|---|---|---|---|---|---|
| G1 | `cd D:/wt/recov && … && CARGO_TARGET_DIR=D:/wt-targets/recov timeout 1500 cargo test -p spatial-kernel --lib --test recovery_crash -- a_projects_record_whose_data_moved_is_offered_as_found_at_the_reopen_that_relinked_it the_records_locations_writer_refuses_a_path_over_the_stores_bound > D:/wt-data/recov-gate-1206/reviewer/g1-kernel-rows.log 2>&1` | 25 min | 09:20:07Z → 09:20:52Z | 0 | g1-kernel-rows.log (m-01-hold.txt) | 49,441 → 49,440 | 77,735 → 77,736 |
| G2 | `cd D:/wt/recov/frontends/shell && … && timeout 600 npx vitest run src/project/RecoveryOffer.test.tsx src/App.recover.test.tsx -t "an_empty_list_with_more_shows_the_footer\|recover_of_a_projects_record_applies_the_steps_to_the_open_and_records_none\|a_refused_recovered_filter_of_a_projects_record_is_shown_and_stays_the_views_filter" > D:/wt-data/recov-gate-1206/reviewer/g2-shell-rows.log 2>&1` (the `\|` is a plain `\|` in the command; it is escaped here only for the table) | 10 min | 09:20:54Z → 09:21:24Z | 0 | g2-shell-rows.log (m-02-hold.txt) | 49,440 → 49,419 | 77,736 → 77,736 |
| G3 | `cd D:/wt/recov && … && timeout 2400 bash D:/wt-data/recov-gate-1206/reviewer/g3-mutations.sh` (the script's own stamps: 09:21:32Z → 09:22:20Z) | 40 min | 09:21:26Z → 09:22:33Z | 0 | g3-summary.log and g3-M-*.log (m-03-hold.txt) | 49,419 → 49,380 | 77,736 → 77,735 |

- Every hold was granted without a wait and released.
- npm test's pretest build was not run.
- No run reached its bound, and none was repeated.
- Disk stayed above both floors at every reading.
- The cargo prefix and the vitest form are the worker's, from its r-27-mutations.sh.
- g3-mutations.sh calls g3-mutate.mjs. Both were written by Bash into my folder.

## Each row's result at the head
- **K-C49:** ok, 1 passed, 3 filtered out (G1).
- **K-C50:** ok, 1 passed, 202 filtered out (G1). E3: both its `starts_with` and its `ends_with` held on Windows here too.
- **S-13, S-14, S-15:** G2 reported "Test Files 2 passed (2)" and "Tests 3 passed | 13 skipped (16)". The `-t` filter names exactly these three tests.

## The mutations at d8bde50c (G3)
Each mutation was applied alone, by an anchor that had to occur exactly once (each did). Each was restored by `git checkout --`. For each I checked the sha256 before and after, and the porcelain after.

| mutation | the change (worker's change where the form leaves it open) | row exit | failure, verbatim from the log | restore |
|---|---|---|---|---|
| M-K49 | the `Say::Offer if judged.at_open => RecoverableData::Found {},` arm of `entry` removed (the worker's) | 101 | `assertion `left == right` failed: the open found the data, wherever it was moved to` / `left: NotFound` / `right: Found`. The panic is at K-C49's `assert_eq!` on `l.records[0].data`, the entry's state, as the row says. | sha256 a84bf91a… equal; porcelain [] |
| M-K50 | in `locations_file`, `.or_else` retries with the path cut to 64 characters by `to_string_lossy` (the worker's) | 101 | the panic message begins `refused: [123, 34, 102, 111, …`. The panic is at the `expect_err("refused")` call (column 64 of that line in the mutated file), so the failure is at `expect_err`, as the row says. | sha256 2b74034d… equal; porcelain [] |
| M-S13 | L3's Old restored | 1 | `AssertionError: expected [] to deeply equal [ Array(1) ]`, at the footer assertion: no footer shows | sha256 77d683b3… equal; porcelain [] |
| M-S14 | `if (next !== null) commit(step.params.filter);` (the worker's) | 1 | `AssertionError: the recovered filter is queried on the open: expected null to deeply equal { dialect: 'duckdb-expr/0', …(1) }` | sha256 1d123790… equal; porcelain [] |
| M-S15 | `reportViewportOutcome(issue(…), resource);` → `void (issue(…), resource);` (the worker's) | 1 | `AssertionError: the refusal stands as a viewport-refusal condition: expected undefined to be 'skp.filter_unknown_column' // Object.is equality`. Vitest also lists an unhandled rejection, `Error: no such column`, the discarded promise; that is a side effect and adds no assertion. | sha256 1d123790… equal; porcelain [] |

At the end of the script: porcelain [] and HEAD d8bde50c.

## Red first (not rerun)
- **When the red runs ran.** By file time, r-08, r-10 and r-11 were written at 09:44:03 to 09:44:36 +01:00. That is after commit R (09:41:14 +01:00) and before commit C (09:46:49 +01:00). The logs themselves name no commit.
- **K-C49 (r-08):** fails at the entry's state, left NotFound, right Found. Its panic line is the same K-C49 `assert_eq!` on `l.records[0].data`, by `git show b8f62d43:kernel/tests/recovery_crash.rs`.
- **S-13 (r-10):** fails at the footer assertion, as in the table above.
- **S-15 (r-11):** fails at the condition assertion.
- **S-14 (r-14):** passes at R. That is the declared exception.
- **The bodies at R and at the head** (by `git diff b8f62d43 d8bde50c`):
  - `kernel/tests/recovery_crash.rs` and `RecoveryOffer.test.tsx` are identical.
  - In `App.recover.test.tsx`, only two comment lines differ: the RECORDED MUTATION lines of S-14 and S-15 (the mutation's words). No test body line differs.
- **Each failure matches the code commit R lacks.** K-C49 needs C2, S-13 needs L3, and S-15 needs E1. So the red runs did not have commit C's code in the tree.
- **What was in each commit.** K-C50 landed in commit C, which item 11 step 2 allows ("may be"). The custodian's three diff copies match git byte for byte.

## Free checks
**1. The pairs** (my script c1-pairs.mjs, run on the form at cbb00975).
- All 17 of Amendment 75's Old/New pins resolve to Amendment 74's fences by sha256 and byte count.
- At the head, every New occurs once and every Old is gone for L1, L3, L6, L7, L9, L11, P1, P2, P3 and R-S10.
- L2, L10, L12 and L13 are the form's own pairs; they are held by the amendment and not applied.
- Item 4's sentence occurs once, on the one comment line of `refusalGuidance`, byte for byte as the form gives it.
- **L4 (S-13):** New occurs once. Old's two hits are both inside New, because New starts and ends with Old's two lines. No departure.
- **L5 (S-14):** the body is byte-identical to the form's New. Only the RECORDED MUTATION line's mutation words differ, which item 3 gives to the worker. The expected-failure clause is the reviewer's, byte for byte. This departure changes words, though with item 3's leave. For the advisor's fence comparison at the merge check, see D-1.
- **L8 (K-C50):** the whitespace-free New occurs once at the head. rustfmt re-wrapped two lines (`let at =` and the `starts_with` assert). No word changes, so it does not go to the advisor; it is named in D-1.

**2. The counts** (my c2-counts.sh; `git diff --numstat 97e2156d...<c>`, insertions plus deletions):

| group | 9bb5f557 | b8f62d43 | d8bde50c | range | worker's table |
|---|---|---|---|---|---|
| kernel product (with store.rs, Amendment 71 item 4) | 1607 | 1607 | **1636** | 1629–1636 | same |
| kernel product, §2.11 three files | 1605 | 1605 | 1634 | about 1630 (no range) | same |
| kernel tests | 1454 | 1495 | 1495 | 1489–1504 | same |
| protocol | 327 | 327 | 331 | about 331; figure 335 | same |
| shell product | 399 | 399 | 401 | 401–411 | same |
| shell tests, §2.11 list | 503 | 592 | 592 | 579–598 (Amendment 76 item 5) | same |
| shell tests, larger count | 521 | 610 | 610 | 597–616 | same |

- Kernel product is 1636 by my count, at the top of its range and not above it. Every group is within its range.
- **Whole of Part 1.** By the 1c command with N-8's present-path exclusions, the whole went from 42,296 lines in 404 files to 42,461 in 404.
  - The round adds +165 and no file. That is within Amendment 76 item 5's +156 (+139 to +190).
  - `--diff-filter=ADR` between 9bb5f557 and d8bde50c is empty, so no file was added, deleted or renamed.
  - The absolute figures include main's merges: 97e2156d is an ancestor of 9bb5f557. So only the round's delta can be compared with the 5,497 lines over 46 files at 8a6ab2d3.

**3. Amendment 74 item 8.**
- **R-S10's new line, clause by clause** (the advisor's words under the delegation, not the human's), against `recover_session`, `adopt_bound` and `bindable` in `kernel/src/recovery.rs`:
  - "only right after the project is opened": `open.reopened_as == Some(project)`.
  - "before any change is made": `open.bound.is_none() && !holds`.
  - "only when they were recorded for the data this project now opens": `open.uri == header uri`. `open.uri` is the project file's dataset identity, set by `StepRecorder::reopened`.
  - "If Recover is refused again right after an open, they can only be discarded": true in ordinary use.
    - A project's record is listed only at its open, and a start's list never offers it.
    - The project file's identity does not change between reopens with no change. So a dataset mismatch repeats at every reopen.
    - Named case, not blocking: `push` re-checks `bindable` under the state lock. A step recorded during the Recover round trip refuses with this code, and a third try could then succeed. That needs timing inside one request round trip.
  - Every clause holds.
- **R-S1 at a start with no entry and `more` kept** (`RecoveryOffer`, the render after L3):
  - The page shows the heading, an empty list and R-S7's footer, with no control.
  - Both ways the item names reach this state:
    - a reply `{records: [], more: true}`: S-13's state;
    - the last entry recovered or discarded while `more` is true: `drop` filters entries and keeps `more`.
  - `more` is set only in `list_recoverable`'s start arm:
    - at the walk's 64 cap, which leaves an `unsaved-` record past it;
    - by a Locked or Withheld verdict on a taken `unsaved-` record.
  - Either way, an `unsaved-` record of a run that ended without `end_session` is still kept. So the heading is true of what the page shows. At an open, `more` is always false and the heading is not rendered.
- **The corrected comment in `list_recoverable`** ("only for a start's entries. An open's offered record is `found` with no look") matches `entry`: the `at_open` arm comes before the metadata arm.
- **K-C49's text against item 3:**
  - crash in project mode by K-C19's harness (`scratch(TEST, "project")`);
  - the data moved to `moved/parcels.parquet`;
  - the reopen through `open_project_command` with `relink`;
  - one entry, `Found {}`;
  - `recover(&hex, Some(&handle))` accepted with `opened` none;
  - the real seam;
  - the doc in the file's own `/// **K-…**` form.
  - All match.
- **S-15's text against item 3, as Amendment 76 changes it:**
  - it reopens as S-14 does, with a `filter.apply` step and `opened` null;
  - the candidate arm is set in the test;
  - the stand-in's `reissueReply` is set after the open's click and rejects with the mocked client's `SkpCallError`;
  - three assertions: the condition (`.canvas-refusal .admission-refusal-code`), `.filter-active`, and `mocks.recorded` equal to `[]`;
  - no new string.
  - All match.
  - The selector does not tell a `viewport-refusal` from a `canvas-refusal` route. The canvas is mocked here, so only `reportViewportOutcome` can raise this code.
- **C2's code:**
  - `Judged.at_open` is a private field. `judge(_, true)` is called only in the open arm, `recover_session` calls `judge(_, false)`, and `Probe::Failed` gives `Only(NoStep)`.
  - In `entry`, `Quiet` gives none, `Only` gives `CannotBeOffered`, and `Offer if at_open` gives `Found`.
  - So `NotFound` cannot be given at an open. The clause is true by reading. The start arm is unchanged.
- **E1's route, per arm** (`frontends/shell/src/App.tsx`):
  - Candidate arm: `issueQueryRef.current` is bound to `session.reissueUnrestricted`, and the first look is `reportViewportOutcome(session.reissueUnrestricted(null, activeFilterRef.current), …)`.
  - Baseline arm: `issueQueryRef.current = issueViewportQuery`, and the first look is `reportViewportOutcome(issueViewportQuery(null, null, activeFilterRef.current), …)`.
  - E1 calls `issueQueryRef.current(null, null, activeFilterRef.current)` and passes it to `reportViewportOutcome`, so it reaches the same function as each arm's first look.
  - The plain build's arm is candidate: `DEFAULT_RESIDENCY_ARM` is `"candidate"`, per `residencyArm.test.ts` and the doc in `candidateArmSession.ts`.
  - The worker's account holds.
  - The doc comment of `handleRecovered` is true.

**4. Amendment 76 item 6.**
- `reportViewportOutcome` is a function declaration in the component body, so it is new at each render.
- **What it reads:**
  - refs: `admittedDatasetRef`, `sessionEndedRef`, and `viewIdRef` through `viewTargetNow`;
  - `dispatchConditions`, a `useReducer` dispatch;
  - `endSession`, a `useCallback([])`;
  - module functions: `formatRefusal`, `isSessionEndedRefusal`, `refusalDetailOf`, `SkpCallError`.
- **The deps array** is `[handleAdmitted, reportViewportOutcome]`. `handleRecovered` is therefore new at each render, and closes over that render's copy.
- **Who calls `onRecovered`:** the prop is used only at the two `RecoveryOffer` mounts. `RecoveryOffer` calls it only inside `recover()`, after an await, from a click. Its list effect depends on `[projectDataset]` alone. A new identity re-runs nothing.
- **Why a closure from an earlier render is safe:** it reads the same refs and stable functions, so it behaves identically.
- In the round diff I found no retry, wait or lint switch (searched for eslint, setTimeout, retry, waitFor, sleep and fake timers).
- The account holds.

**5. Amendment 74 item 9.**
- I read the six texts as about a start.
- I then searched the form above Amendment 74 for `metadata`, `found`, `not-found` and the OP-R rows. I also searched SKP-V0 §13, `recovery.rs`, `commands.rs` and `types.ts` at the head.
- Every other hit is about a start or the dedupe. Examples: Amendment 4's dedupe step 5 ("once per start"), K-C5, K-C17, R-S5's row, and §2.7's `not-found` bullet, which item 9 keeps.
- I found no further text that C2 makes untrue at an open.
- §8 item 1 ("a path in any reply") is now in tension with L6/L7's declared exception, but that exception documents an engine passthrough that existed before the round. That is E2's own subject under ADV-2026-12-06-24 item 9, not a C2 text.

**6. The classes.**
- **Class 8 and class 9:** recorded before the code. Amendment 74 is at 1417cf33 (08:31:59 +01:00), Amendment 76 at cbb00975 (09:35:19 +01:00), and commit R at 09:41:14 +01:00. They fit.
- **Class 2 (L10, L12, L13, and item 9's texts):** fits the form's own usage, but not the template's letter. See D-2 (to the advisor).
- **Item 7 (the declared gap):** consistent with the code. A record whose dataset is not the open's is now `Found`, then refused `…_not_for_this_open` at Recover.
- **Item 12 (E3):** both assertions held, in the worker's run and in my G1.

**7. Amendment 76 items 1 to 4.**
- In `App.recover.test.tsx`, the diff from 9bb5f557 is additions only, plus one change to a non-test line: `beforeEach` gains `reissueReply: null` and keeps `setResidencyArm("baseline")`. No test that stood at 9bb5f557 changed its assertions or its arm.
- **The stand-in (item 2):** a `vi.mock("./residency/candidateArmSession")` whose `reissueUnrestricted` adds the filter to `mocks.requests` and returns `mocks.reissueReply`, or an issued `st_1` reply by default. It is reset in `beforeEach`, and S-15 sets a rejection with the mocked `SkpCallError`. This is as item 2 gives it.
- **Item 3's withdrawn edit:** not made. `MockViewportStreamManager` is untouched.
- "with the request read from the stand-in" (item 2 and ADV-2026-12-06-31 item 5): no S-15 assertion reads `mocks.requests`. The stand-in records the request. Item 4 declares that only S-14 pins the request's filter, on the baseline arm. I read it as consistent; noted only.

**8. The worker's slips.**
- **The `sleep 1` and the polling of its own logs:** process slips only. They read logs and wrote nothing, so they touch no result.
- **The `scan-dist` line:** `scan-dist: reviewed row app.js local-filesystem-path 7291: not found`.
  - It comes from the bundle viewer's build, run by the shell's prebuild, which the round does not touch.
  - The build exited 0. The rows were run by vitest without the pretest, by the worker and by me.
  - It touches no result.
- **The cargo lock waits:** 40 lines of "Blocking waiting for file lock on package cache" in r-25. They delayed the run but changed nothing in it: 134 files and 1716 tests passed. They touch no result.

**9. PR 370's CI**, read once at 09:24:34Z for head d8bde50c:
- **pass:**
  - L1 · cargo test (ubuntu-24.04)
  - L1 · cargo test (macos-latest)
  - cfg boundary
  - tauri build (NSIS)
  - typecheck · build · vitest · cargo test
  - cargo fmt --check
  - ported-notices
  - test · verify:plan · queue/site drift
- **in progress:** `cargo test --workspace (windows-latest)`, in run 47631647125, started 09:10:05Z.
- No run was red, cancelled or timed out. Nothing was restarted, and I did not wait.
- The PR shows `mergeable: CONFLICTING` with main. Noted only; it is not this gate's.

## Posture, for the round as a whole
- **(a) docs/09, read whole at the head:** changes nothing. The round adds no network access, socket, grant, credential path, export or publish, and no data-to-AI path. E2 documents an engine message's local path that already crossed before the round.
- **(b) The data plane's admission of a consumer (ADR-019, ADR-020):** changes nothing. No data-plane or streaming file is touched. E1 issues through the existing `issueQueryRef` binding of each arm.
- **(c) The app's commands and capabilities/:** changes nothing. No src-tauri or capabilities file is touched, no command or wire field is added, and the `commands.rs` change is doc lines only.

## Findings
**Correctness:** none. **Evidence:** none.

**Documentation (must-fix before the merge):**
- **D-1 — the record of the pair departures.**
  - Evidence: c1-pairs.out.txt and c1b-departures.out.txt.
    - L8's New is at the head only up to rustfmt's re-wrap of two lines. Whitespace-free, it matches once.
    - L5's New differs in the S-14 RECORDED MUTATION line's mutation words, which are the worker's under item 3. The expected-failure clause is unchanged.
  - Item 11 has the advisor compare the fences with the diff by script at the merge check. A byte comparison will report both.
  - Change: the closing amendment names both, as references with no prose restating them:
    - L8: "New stands at d8bde50c up to whitespace (rustfmt); whitespace-free match once";
    - L5: "mutation words the worker's under item 3; the rest byte for byte".
  - L5 changes words, so the brief's rule sends it to the advisor. **To the advisor** for the comparison at the merge check.
- **D-2 — class 2's fit. To the advisor.**
  - Evidence: the template defines class 2 as a run whose outcome differs from a §3/§5 prediction. L10, L12, L13 and item 9's six texts are §2, OPEN-1, Amendment 2 and §9 texts, and no run showed the difference; a gate's reading did.
  - Change: none to code. The advisor confirms class 2 by analogy, as ADV-2026-12-06-24 item 9 and ADV-2026-12-06-27 items 6 and 12 chose it, or names the class.

**Observations, not findings:**
- **Windows CI:** cargo test on windows-latest was still running when I read CI. The merge check needs its result.
- **The comment above the `[admitted]` effect's deps** calls `reportViewportOutcome` "stable across renders". That holds of its behaviour, not of its identity. The text is from before the round, and the round now lists the function as a dep.
- **A timing case:** E1's refusal can be cleared by a first look that resolves later. That needs a Recover click inside the first look's own round trip, the same window an Apply has.

## Files read (with the part)
- **D:/wt/read-1206g, governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md:**
  - Amendments 74 to 76, whole;
  - §2.7; §2.11; §5 to §8;
  - Amendment 2's N-8 and its C-5/C-7 texts (by search);
  - Amendment 4's dedupe steps;
  - Amendment 10 item 6;
  - Amendments 62, 63 and 71 (count lines);
  - searches for metadata, found and OP-R.
- **The 1c form** at 0bcf5434 (its counting command line, by `git show`).
- **D:/wt/read-1206g/docs/PREREGISTRATION-TEMPLATE.md:** the class list.
- **D:/wt/read-1206g/state/directives:** ADV-2026-12-06-31, whole. Directory listing for the others; their texts were not read.
- **D:/wt-data/recov-gate-1206:** am76-round-worker-report.md (whole); the three diffs (whole; byte-compared with git); round-commits.txt.
- **D:/wt-data/recov-am74:**
  - r-27-mutations.sh, r-23-mutate.mjs, r-28-mutations.log, r-01-count.sh (whole);
  - r-08, r-10, r-11, r-14 and r-16 to r-21 (failure, result and head lines);
  - r-25 (scan-dist, lock-wait and result lines);
  - m-13 and m-18 hold files;
  - the folder's listing and file times.
- **D:/wt/recov at d8bde50c:**
  - `frontends/shell/src/App.tsx`: `issueQueryRef`, `commitFilterChange`, `applyFilterWith`, `handleAdmitted`, `handleReopened`, `handleRecovered`, `endSession`, `reportViewportOutcome`, the `[admitted]` effect's bindings and its deps comment, `viewTargetNow`, the reducers, the `RecoveryOffer` mounts.
  - `frontends/shell/src/project/RecoveryOffer.tsx`: whole.
  - `frontends/shell/src/project/RecoveryOffer.test.tsx`: `mount`.
  - `frontends/shell/src/conditions/ConditionView.tsx`: `NOTICE_CLASS` and `ConditionView`.
  - `frontends/shell/src/filter/FilterPanel.tsx`: the `filter-active` line.
  - `frontends/shell/src/App.lateResult.test.tsx`: the header and the stand-in's opening.
  - `frontends/shell/src/residency/*`: `DEFAULT_RESIDENCY_ARM` lines.
  - `kernel/src/recovery.rs`: the module doc, `Say` to `entry`, `walk` to `candidate`, `list_recoverable` to `bindable`.
  - `kernel/src/session_history.rs`: `Open`, `State::open`, `reopened`, `locations_file`, K-C50.
  - `kernel/tests/recovery_crash.rs`: the helpers and K-C49; `kernel/tests/recovery.rs`: the K-C43 lines.
  - `protocol/skp/SKP-V0.md` §13.1 to §13.3 and the round's lines; `docs/09_Security_and_Privacy.md`, whole.
- **Git and gh:** `git show b8f62d43:kernel/tests/recovery_crash.rs` (lines around the K-C49 assert); `gh pr checks 370`; `gh pr view 370`; `gh run view 47631647125`.
- **My logs and scripts** (D:/wt-data/recov-gate-1206/reviewer):
  - logs: g1-kernel-rows.log, g2-shell-rows.log, g3-summary.log, g3-M-K49.log, g3-M-K50.log, g3-M-S13.log, g3-M-S14.log, g3-M-S15.log;
  - holds: m-01-hold.txt, m-02-hold.txt, m-03-hold.txt;
  - scripts and outputs: c1-pairs.mjs and .out.txt, c1b-departures.mjs and .out.txt, c2-counts.sh and .out.txt, g3-mutate.mjs, g3-mutations.sh.

Everything above is my paraphrase, except spans in backticks taken from logs or code and the quoted clauses of R-S10, which are byte-copied.

REPORT PATH: state/consults/gates/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-76-round-gate-reviewer.md

No call was refused.
