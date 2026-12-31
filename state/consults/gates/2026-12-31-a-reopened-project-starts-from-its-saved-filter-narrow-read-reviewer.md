NARROW READ, pull request 540 after its gates: PASS at a183c431e; the eight lines hold; both comment lines true; anything else changed no; posture (a) changes nothing (b) changes nothing (c) changes nothing

REPORT PATH: state/consults/gates/2026-12-31-a-reopened-project-starts-from-its-saved-filter-narrow-read-reviewer.md

Reviewed: cut/a-reopened-project-starts-from-its-saved-filter @ a183c431ef03c66481ad29268d78eb5fc0e4f790, only what follows 3f65d5aa0 (commits 99724d9f0 and a183c431e). I read code and logs, and ran no build or test. The order's size and hash matched.

**1. The eight test lines: mine, and they hold what I meant.**
- **By bytes** (my script `narrow.mjs`): the block in my gate report stands once in the new `kernel/tests/recovery.rs`. The new file without that block equals the file at 3f65d5aa0.
- **What they hold:** an open that was not reopened gets no base, even though another open of the same run has one. In T6 the reopened open holds base F1. The plain open of the same data has one style step at the saved value, and saves with F1 into its own new folder. So only the filter can withhold its mark.
- **The mutation:** `mut-own.diff` is my change and nothing else, inside `mark_saved_here`. It takes the first base of any open instead of the saving open's.
- **Its result** (`hold6-mut-own.log`):
  - T6 alone is red, at the last assertion ("a plain open"): Written for Withheld. Its two earlier assertions passed first.
  - The other 49 tests of `recovery` and the 23 of `project_save` pass.
  - The change from Withheld to Written also shows that no other reason was withholding the mark.
- **Without the mutation** (`hold6-green.log`): 50 and 23 passed.
- `hold6-run.log` shows the mutated file's status empty afterwards.
- This closes F1 of my gate report. I doubt neither run.

**2. The head comment of `kernel/src/session_history.rs`: true, clause by clause.**
- **"applies nothing":** `record_step` checks the step, writes one line and updates `Reached`. No code here changes a view, a filter or a style. The client has made the change before the step arrives.
- **"holds in memory what the steps last set":** `Record.reached` keeps the last value of the filter and of each style property. `Reached::note` sets it only after the append succeeded, and `push` in `recovery.rs` sets it for a recovered record.
- **"and a reopen's saved filter":** `Open::started_filter`, set by `StepRecorder::reopened` alone from the project file's workspace.
- The line does not say these are all it holds. The last step's id and the opens' identities and bindings are in memory too, so it is not made untrue by them.
- It is the line of ADV-2026-12-31-62 item 5 by bytes, and it closes F2 for this file.

**3. Clause (9) with "can show": true, and more exact than before.**
- In each of the three cases (still on its way, never sent, refused) the kernel holds no clearing step. `differs` then compares the saved "no filter" with the base or with an older filter step, and the save is withheld.
- The line does not follow every time. If the record's last filter step is an older clearing step, and both a later apply and this clear were lost, the two sides agree and the mark can be written. "Can" covers that; "shows" did not.
- That mark is not too early: the file holds no filter, and neither does the map.

**4. Nothing else changed after 3f65d5aa0.**
- The diff has three files, ten lines added and two removed. By my script, each of the two comment files differs from 3f65d5aa0 by its one replacement only. No product code line changed. `git diff --check` is clean.
- The form's ceilings hold, by my own count against 443a6bc9c:

| File | Lines | Ceiling |
|---|---|---|
| KNOWN-LIMITATIONS.md | 4 | 5 |
| kernel/src/project/mod.rs | 34 | 35 |
| kernel/src/session_history.rs | 34 | 40 |
| kernel/tests/recovery.rs | 296 | 300 |
| protocol/skp/SKP-V0.md | 8 | 20 |
| Total, 5 of 5 files | 376 | 400 |

- **Commit messages:** both are true against the logs, each with one sign-off line and no address in its text. The worker did not read the exit codes of verify-quotes and verify-mutation. Both logs end in PASS, so the message's "each passed" stands.

**5. Verdict on this head: PASS.** No finding: none in Correctness, Evidence, Architecture or Documentation.

**Owed before the merge request** (ADV-2026-12-31-62 item 9), not looked at here: the Rust workspace run at this head with its macOS result, and one cite check over the whole tree.

**A sentence to update in the pull request's body, if it still reads as at my gate:** it gave 366 changed lines, evidence at 3f65d5aa0 and nine recorded changes to the product code. At this head the lines are 376 and the changes ten. The whole kernel suite was last run at 3f65d5aa0; `recovery` and `project_save` ran after it. I did not read the body again.

**6. Posture after 3f65d5aa0.**
- (a) What the app exposes (docs/09): changes nothing. The new lines are a test and two comments.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. No data-plane file is touched.
- (c) What the page may call: changes nothing. No command, `capabilities/` file or shell file is touched.

**Final status of the checkout:** HEAD a183c431ef03c66481ad29268d78eb5fc0e4f790, status empty. I changed no file in it. My script stands in D:/wt-data/mk-build-1231/gate/r. Begun 18:51:03 UTC, last checkout reading 18:51:29 UTC.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
