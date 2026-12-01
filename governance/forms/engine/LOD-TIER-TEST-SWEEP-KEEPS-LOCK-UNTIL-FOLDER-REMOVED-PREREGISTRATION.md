# engine/tests: the test tier-folder sweep keeps a finished run's lock file until that run's folder is gone — five-line short form (`AUTONOMY.md` §21d)

Committed before any code, per the short-form discipline; append-only once committed.
- **The node:** the PLAN node lod-tier-test-sweep-keeps-lock-until-folder-removed, placed as filler entry 19, S3, budget 30, by the advisor's ruling ADV-2026-11-16-02, under the human's delegation of 2026-11-13 (`state/directives/2026-11-16-advisor-ruling-adv-2026-11-16-02-lod-tier-test-sweep-keeps-lock-until-folder-removed-filler-19-s3-budget-30-the-sweep-alone.md`). Its item 3 asks, verbatim: "The lock file of a finished run is removed only when that run's folder is gone, either removed by this sweep or already absent. Otherwise the lock file stays, and a later sweep tries again."
- **Why now:** every product piece in the queue waits for the human or for the port, and this one needs neither. It is test code only, with no app launch and no port.
- **Its class:** the five-line form and the reviewer alone (ADV-2026-11-16-06).
  - It is test code only, with no product line, so it has no wire, ADR, CRS, product concurrency, security, persistence or seam.
  - It is under 150 lines and 8 files (§21c).
  - Its form names a lock file, so its worker is worker-high (ADV-2026-11-18-02 item 2 (a)).
  - The gate says the posture's three sentences (ADV-2026-11-29-06).
- **No retry, sleep, longer timeout or skip** is added, and none is used to make a test green (ADV-2026-11-22-01 item 2).
- **Its heavy runs.** The ruling's item 4 has them yield to the port's series: "Its heavy runs yield to PR B's agents under ADV-2026-11-15-17 item 4." So no build of this piece starts while a series is at the port. Its engine target goes on D:, and it starts only with D: above its floor of 30 GB after the build's room is counted.
- **Merge:** test code only, on main as its base, by the advisor's merge check.
- **Rule (00) at this commit:** no open pull request touches a path under engine/tests/common. The custodian checked by gh over every open pull request at this commit. The new test file is new, and no protocol/ path is touched.
- **The records:** the custodian keeps the PLAN node on main. The branch carries no PLAN file and no generated file.

```
Authority: PLAN node lod-tier-test-sweep-keeps-lock-until-folder-removed; the advisor's ruling ADV-2026-11-16-02 items 1 to 4, under the human's delegation of 2026-11-13; reuse index: no prior art recorded for "stale run folder sweep lock file" (tools/reuse.mjs in the read-only reuse clone at 89bbac37, exit 1, run by the custodian on 2026-11-30).
Scope: at most 2 files: engine/tests/common/mod.rs, only the function take_folder_and_sweep, its doc comment, and its visibility, so that one test file can call it; and one new test file under engine/tests/. Declared line budget <= 90 changed lines in the merged diff by §21c's counting (insertions plus deletions, comments and tests counted), this form excluded. Block on sight: any file under engine/src or kernel/src; any change to an existing test's assertion; a Cargo.toml or a lockfile; a CI workflow; any line of engine/tests/common/mod.rs outside take_folder_and_sweep, its doc comment and its visibility.
Change: the sweep handles each lock file that it can open, which is a finished run's. For each, it removes the run's folder first. It then removes the lock file only when that folder is gone, either removed by this sweep or already absent. Otherwise the lock file stays, so a later sweep finds that run again and tries again. The handle on the finished run's lock is released before the lock file's removal, as now. Nothing else changes: a live run's lock still cannot be opened, so its folder is still skipped; this run's own lock and folder are taken as now; and no age, clock or process-liveness test is added.
Tests+mutation: one new test file, Windows-only like the sweep (#[cfg(windows)]), run by cargo test in the engine crate. Its tests are named for the rule, for example a_folder_that_cannot_be_removed_keeps_its_lock, a_later_sweep_removes_it_once_released and an_absent_folder_loses_its_lock. They work in a runs folder of their own under CARGO_TARGET_TMPDIR, never in lod-tier-runs. A finished run is made as a folder with a lock file beside it that nobody holds, plus one file inside the folder that the test holds open with no sharing (share_mode(0)). So the folder cannot be removed while its lock can be opened, with no timing window. A first sweep leaves both the folder and its lock file. After the test drops its handle, a second sweep removes both. A finished run whose folder is already absent loses its lock file. Red then green: the tests run first against the sweep unchanged, and the first test fails because the lock file is gone; they pass with the change. Mutations: removing the lock file whatever the folder's state turns the first test red; never removing it turns the second test red. If a folder cannot be held unremovable this way, the worker stops, and the question goes to the advisor as an OPEN item (ADV-2026-11-16-02 item 3 (b)).
Out-of-scope: ADR none; security none -- test code only, the standard library, no dependency, no workflow; wire none; guarantee none touched -- no product line changes; the lock race at a reused process id, which the two gates' reports record (item 3 (c)); every platform other than Windows, where the sweep does not exist.
```

## Amendment 1 — 2026-12-01 — the custodian's: the gate's PASS WITH NOTES at 264f11c5; the size; CI at the head; to the merge check

*References only. Nothing above is edited.*

1. **The gate.** The reviewer's build gate, the reviewer alone, at 264f11c58d607bb8d0e8cde15c73d8d63bf9fc22 gave PASS WITH NOTES, the gate log's row 955, attempt 1. Its report is filed at `state/consults/gates/2026-12-01-lod-tier-test-sweep-keeps-lock-until-folder-removed-build-gate-at-264f11c5-reviewer.md` (sha256 of the file as filed 47e0386c514fdd7146a4847677cc1821343f14e46daac9cd55824cfc4b32ab58).
   - There is no Correctness and no Documentation finding, so there is no correction round.
   - The tests were red first at b756b3f1, with only the visibility changed. The reviewer's own runs were green, and both mutations were red at the assertions this form names.
   - The posture changes nothing for (a), (b) and (c) (ADV-2026-11-29-06).
   - The gate leaves open, unruled: whether the caller rule reaches the new visibility of a test helper; and two processes of the one test binary on one build folder.
2. **The size.** By the numstat from the merge base f3c7ed02 to 264f11c5: 82 lines in the two files the Scope names (`engine/tests/common/mod.rs` 11 and 5; `engine/tests/lod_tier_sweep_keeps_lock.rs` 66 and 0), under its 90.
3. **CI at 264f11c5.**
   - The push run 46622772190 is green on Windows, macOS and Ubuntu.
   - The pull request run 46623363704: its first attempt's macOS job was cancelled with no step run; the custodian re-ran it at 2026-12-01T10:56:35Z (date -u, the hold note), and its attempt 2 is green on all three.
   - Every check on the pull request passes at the head: 20 checks over 12 runs (46622772059, 46622772091, 46622772169, 46622772190, 46622772198, 46623363697, 46623363704, 46623363728, 46623363754, 46623363819, 46623363988, 46623364025), each read at this head with conclusion success.
4. **Next:** the pull request's body, the pull request out of draft, and the merge request to the advisor, naming the two open points of item 1.

## Amendment 2 — 2026-12-01 — the custodian's: merged; the open points ruled; main's runs; the closing records

*References only. Nothing above is edited.*

1. **Merged.** PR 376 is merged at its head 264f11c58d607bb8d0e8cde15c73d8d63bf9fc22 by the merge commit 1efdcaf88fe9b56e0c2679090407dbbf6b18caba, by GitHub, at 2026-12-01T11:43:58Z, on the advisor's MERGE verdict, filed at `state/consults/merge-checks/PR-376-264f11c58d60.md`, and ruling ADV-2026-12-01-13, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-13-pr-376-merged-the-caller-rule-and-tests-folders-two-runs-on-one-build-folder-stand.md`.
2. **The gate's two open points are ruled** by ADV-2026-12-01-13 items 1 and 2. The caller rule does not reach the new visibility of a function under a crate's `tests/` folder, and that holds for nothing else. Two processes of the one test binary on one build folder stand as they are; that would be the first candidate cause if one of the three tests is ever red in that case.
3. **Main's runs** (its item 3).
   - At the merge commit, success: Product CI — Rust workspace 46639271482, Ported notices 46639271581, Product CI — shell 46639271628, Rust fmt 46639271801, Exposure scan 46639271921.
   - At the merge commit, failure: Governance CI — plan, queue, site 46639271771 and Pages — plan, site, deploy 46639271566. Each failed on one verify:plan issue, by its failed log: this node's status was still in-progress after the merge.
   - The node was set done at cd0da6fc9dab28557881e74a064712c448e26744, a records commit, where each run ended in success: Exposure scan 46643552818, Governance CI — plan, queue, site 46643552879, Pages — plan, site, deploy 46643552921, Ported notices 46643553236.
   - Reported to the advisor as logged at 2026-12-01T12:15:30Z (date -u, the hold note), with no revert proposed: the red was the record, not the merged code. ADV-2026-12-01-14, filed at `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-14-main-red-after-pr-376-on-a-plan-record-no-revert-open-nodes-and-merge-requests-from-now.md`, rules no revert; the finding's node, main-red-at-1efdcaf8-verify-plan-sweep-node-in-progress-after-its-merge, is opened and closed in this filing.
4. **The closing records** (its item 4), by literal paths, as logged at 2026-12-01T12:16:03Z: the worktree D:/wt/sweep, with its branch kept; its target D:/wt-targets/sweep; the reader D:/wt/read-1201f and its target D:/wt-targets/read-1201f. The logs under D:/wt-data/sweep are kept.
5. **The node is done** in PLAN.yaml, with evidence `{pr: 376}`.
