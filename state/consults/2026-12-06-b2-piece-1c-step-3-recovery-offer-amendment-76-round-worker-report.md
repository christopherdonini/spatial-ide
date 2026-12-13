*The worker's report on PR 370's correction round under Amendments 74 to 76 (PLAN node `b2-piece-1c-step-3-recovery-offer`): PUSHED at d8bde50c, the rows red first at b8f62d43. Its dispatch is noted at 2026-12-06T08:36:36Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T09:12:30Z (date -u, the hold note), with the harness's two-space indent removed (20532 bytes, sha256 94dd5d0fb55328a583ba192f2c35c1761820fdc3ada7ce2b7240b7163945598e); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T08:36:26.976Z to 2026-12-06T09:11:08.419Z, the model claude-sonnet-5-5 only (795 records); tool_use items Read 2, Bash 1463, Write 4, SubagentHandback 1 as the script counts them over the records; the script lists 646 entries against the main checkout: 645 Bash calls whose working folder was the main checkout (via cwd), and its final message, which names the main checkout among what it did not read. No call refused. Its own notes name one sleep and its polling of its own logs, against its brief's one way to wait, and three pair departures; both gates read them (ADV-2026-12-06-35 item 9). It is a report, not a gate verdict.*

---

ROUND: PUSHED d8bde50ce0ba3779f01f61b816bbc9834ac4c8fe; red at b8f62d43ec3ba6cc42ecee22a665ce457cf8319b

Model and effort: Sonnet 5.5 (claude-sonnet-5-5), worker, high-effort variant. Checkout D:/wt/recov, branch cut/b2-piece-1c-step-3-recovery-offer, started at 9bb5f55729408e67536bf1c8e320b0ab515e67a5. The push was a fast-forward. After it, `ls-remote` shows the branch at d8bde50c (equal to HEAD) and `git status --porcelain` is empty. Data folder (mine): D:/wt-data/recov-am74 (logs r-08 to r-29, holds m-03 to m-18, the written scripts, the commit messages).

NOTES UP FRONT
- No call was refused. Two process slips, and some deviations from the brief (below).
  - I used `sleep 1` once while waiting on the first cargo run. That breaks "one way to wait". I did not repeat it.
  - While waiting for each hold and each background run I polled my own log files with many short Bash reads. This is a polling loop in effect, though I had no other way to wait. No watcher, Monitor, ping or sleep was used after the one slip. Each poll read only my own logs and hold files.
- The commits carry a Signed-off-by line. I did not type it: my message files `m-02-commitR.txt` and `m-09-commitC.txt` have none, and the repo's `.githooks` (core.hooksPath) adds it. I used no `-s`.
- Deviation 1: K-C50 (L8) is not byte-identical to the amendment's New. Cause: `cargo +1.100.0 fmt --all` re-wrapped two lines (the `let at =` line and the `starts_with` assertion). The same formatter also touched nothing else.
- Deviation 2: L4's Old occurs twice at the head, because it is a prefix of its New. L5's New is not byte-identical at the head. `r-17-check-head.mjs` printed: L4 new 1 old 2; L5 new 0 old 0; L8 new 0 old 0. The other pairs print new 1 old 0. For L5 the cause is the comment-clause edit in commit C (see item E, S-14 and S-15 comments). For L8 the cause is rustfmt.
- The first worker's size figure for `r-02-slots.mjs` (3,347) differs from `wc` (2,288). I did not use the figure. I reused the script only to check slots.
- The pretest build printed `scan-dist: reviewed row app.js local-filesystem-path 7291: not found` (and two matched rows). The build exit code was 0 and the record was written. I did not touch it.
- The `npm test` log shows 40 lines of "Blocking waiting for file lock on package cache" (tests that spawn cargo waited on the cargo cache lock, held by some other process, and then went on). All tests passed.

STEP 1: disk and tools
- Disk before the heavy calls (`df -m`): C: 49,455 to 49,740 MB free; D: 59,330 to 59,700 MB free (75,534 MB after the last run). Both above the floors (C: 40,960; D: 50,000) at every check.
- Tools: cargo with the 1.100.0 toolchain for rustfmt (`cargo +1.100.0 fmt --all`), node, vitest 5.0.1, vite 6.4.3, tsc. Nothing installed; no clippy, `npm ci`, `npm install`, app or e2e run.

STEP 2: pairs, by script (only in commit C)
- Applied by `r-05-apply.mjs` from `r-04-slots.json`, each Old checked to occur exactly once: L1, L6, L9 (`protocol/skp/SKP-V0.md`), L3 (`frontends/shell/src/project/RecoveryOffer.tsx`), L7, L11, P3 (`kernel/src/recovery.rs`), P1 (`protocol/skp/src/v0/commands.rs`), P2 (`frontends/shell/src/skp/types.ts`), R-S10 (`frontends/shell/src/admission/formatRefusal.ts`).
- Not applied (the form's own pairs): L2, L10, L12, L13. The form was not edited.
- Checked at the head by `r-17-check-head.mjs`: every New occurs once and every Old is gone (L4, L5, L8 as in the notes above).
- The ADV-27 item 7 sentence was byte-copied by script (`r-15-sentence.mjs`, 197 bytes, occurs once, on line 163 of `formatRefusal.ts`, which is still one line).

STEP 3: commit R (b8f62d43), red first
- Files: `kernel/tests/recovery_crash.rs` (K-C49), `frontends/shell/src/project/RecoveryOffer.test.tsx` (S-13), `frontends/shell/src/App.recover.test.tsx` (S-14 and S-15, plus the candidate-arm stand-in).
- Counts taken before the commit (working tree) and again after it: equal.
- Red runs (logs r-08, r-10, r-11):
  - K-C49: assertion `left == right` failed, message "the open found the data, wherever it was moved to", left NotFound, right Found.
  - S-13: `AssertionError: expected [] to deeply equal [ Array(1) ]` at `expect(texts(".recovery-more")).toEqual([MORE_TEXT]);`.
  - S-15: `AssertionError: the refusal stands as a viewport-refusal condition: expected undefined to be 'skp.filter_unknown_column'`.
  - S-14 passed at R (r-14). That is expected: at 9bb5f557 the `next === null` arm already makes the filter active through `applyFilterWith`, and S-14 pins what must not regress. K-C50 was left to commit C (it is green at C; it was not made red first, since its pair is in the code commit).
- One diagnostic run (r-12, r-13) added a temporary line to S-15 to see the stand-in's requests. It showed that at 9bb5f557 `applyFilter`'s refusal recovery re-issues the last active filter (null) after the refused attempt, so `requests.at(-1)` was null. The stand-in did see the recovered filter (`toContainEqual` passed), and S-15's failure is at the condition assertion. I reverted the line with `git checkout -- frontends/shell/src/App.recover.test.tsx` and the porcelain was empty. I removed an extra request assertion so S-15 keeps exactly the amendment's three assertions.

STEP 4: commit C (d8bde50c = head)
- Files: `kernel/src/recovery.rs`, `kernel/src/session_history.rs` (K-C50), `frontends/shell/src/App.tsx`, `frontends/shell/src/App.recover.test.tsx` (comment clauses), `frontends/shell/src/admission/formatRefusal.ts`, `frontends/shell/src/project/RecoveryOffer.tsx`, `frontends/shell/src/skp/types.ts`, `protocol/skp/SKP-V0.md`, `protocol/skp/src/v0/commands.rs`. The full diff from 9bb5f557 is 11 files, 188 insertions, 23 deletions.
- Working-tree counts before the commit equal the committed counts.

STEP 5: green at the head (d8bde50c)
- Rows (all 1 passed): K-C49 (r-16), K-C50 (r-18), S-13 (r-19), S-14 (r-20), S-15 (r-21).
- `cargo test -p spatial-kernel` (r-22, hold m-15): exit 0; 68 result lines: 578 passed, 0 failed, 49 ignored.
- `cargo test -p spatial-skp` (r-24, hold m-16): exit 0; 4 result lines: 66 passed, 0 failed.
- `npm test` in frontends/shell (r-25, hold m-17; pretest build ran): rc=0; 134 test files passed, 1716 tests passed. This included the shell's guidance-line and banned-word tests on R-S10's line: no failure.
- `npm run typecheck` (r-26): rc=0.
- Porcelain empty afterwards (the builds changed no tracked file).

STEP 6: the five mutations (r-27-mutations.sh, one hold m-18, results in r-28-mutations.log and r-29-<mutation>.log; each alone, then `git checkout -- <file>`, porcelain empty after each; head d8bde50c)
- M-K49: remove the line `Say::Offer if judged.at_open => RecoverableData::Found {},` in `kernel/src/recovery.rs`. Row exit 101. Fails: "the open found the data, wherever it was moved to", left NotFound, right Found.
- M-S13: restore L3's Old in `RecoveryOffer.tsx` (`listed.entries.length === 0` alone). Row exit 1. Fails: `AssertionError: expected [] to deeply equal [ Array(1) ]`.
- M-S14: `if (next !== null) commit(step.params.filter);` in `handleRecovered`. Row exit 1. Fails: `the recovered filter is queried on the open: expected null to deeply equal { dialect: 'duckdb-expr/0', …(1) }`.
- M-S15: `reportViewportOutcome(` replaced by `void (` in the `next === null` arm. Row exit 1. Fails at `the refusal stands as a viewport-refusal condition: expected undefined to be 'skp.filter_unknown_column'`. Vitest also lists an Unhandled Rejection (`Error: no such column`, the discarded refused promise). It is a side effect of the mutation, not an extra assertion.
- M-K50: in `locations_file`, the writer retried with the path cut to 64 characters when the store refused it. Row exit 101. The test panicked because the writer gave bytes where a refusal was expected ("refused: [123, 34, 102, ..." in the log).
- All five mutations fail their rows. Nothing was left to report as passing.

STEP 7: E3 (what K-C50's `starts_with` assertion showed)
- Both `starts_with("locations.json: the dataset's path is ")` and `ends_with("over the ceiling of 4096")` held on this machine (Windows, the long path). The long path reached the store's writer; `std::path::absolute` did not refuse it earlier. K-C50 is `the_records_locations_writer_refuses_a_path_over_the_stores_bound` in `kernel/src/session_history.rs`.

STEP 8: free checks by script
- `r-17-check-head.mjs` as above; `r-01-count.sh` at R and at the head (below); sentence occurrence 1 on line 163, line is one line, 197 bytes; porcelain empty; no Signed-off-by typed; no email in this report.

STEP 9: push
- `git -C D:/wt/recov push -q origin HEAD:cut/b2-piece-1c-step-3-recovery-offer`, in its own Bash call, no output, fast-forward. `ls-remote` shows d8bde50ce0ba3779f01f61b816bbc9834ac4c8fe on the branch, equal to local HEAD. Porcelain: empty. Disk after: C: 49,455 MB free, D: 75,534 MB free.

GATES' ITEMS

C2: the code for "`not-found` is not given at an open" (`kernel/src/recovery.rs`)
- `Judged` has a new field `at_open: bool`, documented "Judged for a project's open: its offered entry is `found`, with no look at `place`." `judge()` sets it in both the `only` closure and the final `Judged`. `entry()` has a new arm before the metadata arm: `Say::Offer if judged.at_open => RecoverableData::Found {},`; the existing `Say::Offer => match judged.place.as_deref().map(std::fs::metadata) { ... }` stays for a start. A start's entry is unchanged.
- K-C49 pins it (text below).

E1: the route, and the route for each arm (`frontends/shell/src/App.tsx`, `handleRecovered`)
- Old: `if (next === null) void applyFilterWith(step.params.filter, commit); else commit(step.params.filter);`
- New: `commit(step.params.filter);`, then `const issue = issueQueryRef.current;` and `if (next === null && resource !== null && issue !== null) reportViewportOutcome(issue(null, null, activeFilterRef.current), resource);`, with the comment "A project's record has no first look to come: the recovered filter's query is issued here, as that look is, and its outcome reported as that look's is." The `handleRecovered` doc comment's parenthetical for the `null` case was rewritten to say the same (filter becomes the view's active filter as in the other arm; query issued through `issueQueryRef` and reported by `reportViewportOutcome`, the route the open's first look takes; a refused filter stands as the `viewport-refusal` condition; nothing is recorded). Deps: `[handleAdmitted, reportViewportOutcome]` (was `[handleAdmitted, applyFilterWith]`).
- Candidate arm (the plain build's: `DEFAULT_RESIDENCY_ARM = "candidate"`, `shouldConstructCandidateSession()`): the `[admitted]` effect binds `issueQueryRef.current` to `(bbox, _bboxCrs, filter, options) => session.reissueUnrestricted(bbox, filter, options)`. Its first look is `reportViewportOutcome(session.reissueUnrestricted(null, activeFilterRef.current), admitted.dataset)`. E1's call goes through `issueQueryRef`, so it reaches the same `session.reissueUnrestricted`.
- Baseline arm (`ViewportStreamManager`): `issueQueryRef.current` is the effect-local `issueViewportQuery`. Its first look is `reportViewportOutcome(issueViewportQuery(null, null, activeFilterRef.current), admitted.dataset)`. E1's call reaches the same function.
- Which test drives which: the recover test file's `beforeEach` sets the baseline arm, so S-14 pins the baseline arm. S-15 calls `setResidencyArm("candidate")` and, through a module mock of `./residency/candidateArmSession` (a stand-in `startCandidateArmSession`), drives the candidate arm, which is the plain build's arm. The stand-in is not the real candidate session; what that session does around a refused request is not under S-15.

How `handleRecovered` reaches the present render's `reportViewportOutcome`, and why that is safe
- `reportViewportOutcome` is a per-render function declaration; `handleRecovered` is a `useCallback` whose deps now include it, so each render that changes it makes a new `handleRecovered` that closes over that render's copy.
- It is safe because the function reads only refs (`admittedDatasetRef`, `sessionEndedRef`, and `viewIdRef` through `viewTargetNow`), the stable `dispatchConditions`, the stable `endSession` (`useCallback([])`) and module functions. Any render's copy therefore behaves the same, and there is no stale state to read.
- `handleRecovered` is only passed as `onRecovered` to `RecoveryOffer`, which calls it from click handlers; the offer's list effect depends only on `projectDataset`, so a per-render identity of `onRecovered` re-runs nothing. No lint switch was added; the shell has no lint script in `package.json`.

K-C49's text (`kernel/tests/recovery_crash.rs`; `RecoverableData::Found {}` is the offered state)
```
/// **K-C49.** A project's record whose data moved, at the reopen that re-linked it: the offer is
/// `found`, though the place the record's own `locations.json` holds is gone, and Recover with that
/// open is accepted and opens nothing. Mutation: the at-open entry's state taken from the record's
/// own place again. Expected failure: this test, at the entry's state.
#[test]
fn a_projects_record_whose_data_moved_is_offered_as_found_at_the_reopen_that_relinked_it() {
    const TEST: &str =
        "a_projects_record_whose_data_moved_is_offered_as_found_at_the_reopen_that_relinked_it";
    let dir = scratch(TEST, "project");
    let hex = names(&dir).remove(0);
    let moved = dir.join("moved");
    std::fs::create_dir_all(&moved).expect("the new folder");
    let at = moved.join("parcels.parquet");
    std::fs::rename(dir.join("data").join("parcels.parquet"), &at).expect("the data moved");
    let r = run(&dir);
    let wire = json!({
        "skp": SKP_VERSION, "folder": dir.join("project").display().to_string(),
        "cancel_key": "k", "answer": null, "relink": at.display().to_string(),
        "set_aside_file_id": false
    });
    let req: OpenProjectRequest = serde_json::from_value(wire).expect("the request");
    let reply = r.projects.open_project_command(req).expect("reopened");
    let opened = serde_json::to_value(reply).expect("the reply serializes");
    let handle: DatasetHandle =
        serde_json::from_value(opened["opened"]["dataset"].clone()).expect("a handle");
    let l = r.list(Some(&handle));
    assert_eq!(l.records.len(), 1);
    assert_eq!(l.records[0].record, hex);
    assert_eq!(
        l.records[0].data,
        RecoverableData::Found {},
        "the open found the data, wherever it was moved to"
    );
    let reply = r.recover(&hex, Some(&handle));
    assert_eq!(
        (reply.dataset.as_str(), reply.opened.is_none()),
        (handle.as_str(), true)
    );
    drop((reply, r)); // frees the lock: on Windows a held lock stops a read through another handle
}
```

S-15's text (`frontends/shell/src/App.recover.test.tsx`; the file also gained `import { SkpCallError } from "./skp/client"`, `mocks.reissueReply`, reset in `beforeEach`, and the `vi.mock("./residency/candidateArmSession", ...)` stand-in whose `reissueUnrestricted(_bbox, filter)` pushes `filter ?? null` to `mocks.requests` and returns `(mocks.reissueReply ?? issued)()`). The comment line above the test as committed in C reads: "RECORDED MUTATION for S-15: in `handleRecovered`, the `next === null` arm issues its query and does not report the outcome (`reportViewportOutcome(` replaced by `void (`). Expected failure: no `viewport-refusal` condition stands." S-14's comment as committed in C: "RECORDED MUTATION for S-14: in `handleRecovered`, the `commit(...)` call guarded by `next !== null`, so the `next === null` arm does not make the recovered filter the view's active filter. Expected failure: the last request carries no recovered filter."
```
it("a_refused_recovered_filter_of_a_projects_record_is_shown_and_stays_the_views_filter", async () => {
    setResidencyArm("candidate");
    mocks.reopenReply = async () => ({
      opened: {
        project: "spatial://project/0000000000000000000000000000000a",
        dataset: "ds_00000000000000000000000000000002",
        session: "sr_00000000000000000000000000000002",
        workspace: { filter: null, clauses: [], style: { ...toStyleDocument(DEFAULT_STYLE_STATE) }, view: { centre: [encodeHexF64(2_600_000.5), encodeHexF64(1_200_000.25)], zoom: encodeHexF64(6.5) } },
        view: { state: "applies" },
        check: { observed: [], admission: [] },
        lineage: { folder_file: "absent", previous_file: null },
      },
    });
    mocks.recoverReply = async () => ({
      dataset: "ds_00000000000000000000000000000002",
      opened: null,
      steps: [{ action: "filter.apply", params: { filter: { dialect: "duckdb-expr/0", predicate: "zone = 'a'" } } }],
    });
    await mount();
    mocks.lists.push(async () => ({ records: [recordOf(PROJECT_RECORD)], more: false }));
    await click(".admission-open-project");
    mocks.reissueReply = async () => {
      throw new SkpCallError({ code: "skp.filter_unknown_column", message: "no such column", fields: { column: "zone" } });
    };
    await click(".recovery-recover");
    expect(container.querySelector(".canvas-refusal .admission-refusal-code")?.textContent, "the refusal stands as a viewport-refusal condition").toBe("skp.filter_unknown_column");
    expect(texts(".filter-active"), "the recovered filter stays the view's filter").toEqual(["Applied: zone = 'a'"]);
    expect(mocks.recorded, "no step is recorded for a recovery").toEqual([]);
  });
```

The corrected comment in `list_recoverable` (`kernel/src/recovery.rs`)
```
// Every lock is released: only now is the data's place looked at, and only for a start's
// entries. An open's offered record is `found` with no look.
```
Other words applied by the pairs: L7 (module doc bullet), L11 (`folder_names` doc), P3 (`entry` doc) in `kernel/src/recovery.rs`; L1, L6, L9 in `protocol/skp/SKP-V0.md`; P1 in `protocol/skp/src/v0/commands.rs`; P2 in `frontends/shell/src/skp/types.ts`; R-S10 and the ADV-27 item 7 sentence in `frontends/shell/src/admission/formatRefusal.ts`; L3 in `RecoveryOffer.tsx` (`if (listed === null || (listed.entries.length === 0 && !listed.more)) return null;`).

COUNTS (§2.11, `git diff --numstat 97e2156d...<commit>`, N-8 exclusions, by `r-01-count.sh`; figures stated by the amendment: kernel product 1,620, kernel tests 1,510, protocol 335, shell product 528, shell tests 550)

| Group | Before (9bb5f557) | At R (b8f62d43) | At C = head (d8bde50c) | Range |
|---|---|---|---|---|
| kernel product, four-file list | 1607 | 1607 | 1636 | 1629 to 1636 |
| kernel product, three-file list | 1605 | 1605 | 1634 | not named; my estimate about 1630 |
| kernel tests | 1454 | 1495 | 1495 | 1489 to 1504 |
| protocol | 327 | 327 | 331 | my estimate 331 |
| shell product | 399 | 399 | 401 | 401 to 411 |
| shell tests, §2.11 list | 503 | 592 | 592 | 579 to 598 |
| shell tests, larger count | 521 | 610 | 610 | 597 to 616 |

- Kernel product at C (1636) is exactly at the top of its range, not above it. Every other group is inside its range (protocol and the three-file list against my own estimates).
- No count was above its range before either commit.

FILES READ
- Outside the repo (my data folder): `D:/wt-data/recov-am74/read/` exports: `form-76.md` and `form.md` (the form at cbb0097511ef), `adv-15`, `adv-24`, `adv-25`, `adv-27`, `adv-28` (each also as `-76.md`), `adv-31-76.md`, `first-worker-report-76.md`, `src-architect-rec-76.md` and `src-architect-rec.md` (the architect's recommendation; sections 1, 3 and 4 read again), `src-architect-pairs-76.md` and `src-architect-pairs.md`, `src-reviewer-confirm-76.md` and `src-reviewer-confirm.md`. My own scripts, logs and hold files in the same folder.
- In D:/wt/recov: `kernel/src/recovery.rs`, `kernel/src/session_history.rs`, `kernel/tests/recovery_crash.rs`, `protocol/skp/SKP-V0.md`, `protocol/skp/src/v0/commands.rs`, `frontends/shell/src/App.tsx`, `frontends/shell/src/App.recover.test.tsx`, `frontends/shell/src/project/RecoveryOffer.tsx` and `.test.tsx`, `frontends/shell/src/skp/types.ts`, `frontends/shell/src/admission/formatRefusal.ts`, `frontends/shell/package.json`, and the residency/candidate-arm session code in `frontends/shell/src` (`./residency/candidateArmSession`) for E1's two arms. I read nothing in C:/dev/spatial-ide, any other D:/wt folder or C:/dev/spatial-ide-reuse, and no transcript or task output file.

REPORT PATH: state/consults/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-76-round-worker-report.md

REFUSALS: No call was refused.
