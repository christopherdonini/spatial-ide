# The recovery offer, PR 370's Part 2: the six rows red at a9f17b6a, each at its own assertion, and the count of the whole at its first step (the worker's report)

*Filed by the custodian through a script from the final message of a worker (Sonnet), asked under Amendment 79 item 9 of the form and ADV-2026-12-07-06 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-06-amendment-79-of-the-recovery-offer-g3s-four-questions-and-the-marks-on-block-vi.md`). Its count went to the advisor before the code; ADV-2026-12-07-09 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-09-pr-370-part-2-the-whole-past-its-figure-as-class-8-before-the-code-and-k-c9s-fixture.md`) records it as class 8 in Amendment 80; by the facts script its first call was at 2026-12-07T03:53:29.672Z and its last at 2026-12-07T04:02:08.789Z, on claude-sonnet-5-5 alone, its calls Bash 98, Read 12, Edit 8, Write 2, SubagentHandback 1; the 49 calls the script lists under the main checkout are the Bash tool's starting folder, not a command into it, and its final message names that folder once, saying it was not read. Received before 2026-12-07T04:03:25Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (10465 bytes, sha256 8e707c6589e6805c1101ec8377d26a2d21de3951fcb44c6cb3e3c073f25a0af5). Nothing is changed.*

---

P2 ROWS: RED AT a9f17b6a71c3c9186b46b2323a4b8411c73f96a8 (all six fail by an assertion; nothing pushed). FINDING FOR THE ADVISOR before any code: the whole at 3989179e leaves Part 2 only 354 lines under 6,060, against Part 2's 860 budget (step 2).

**Start checks.** HEAD was 3989179e03b4406460f4de1bf0fc33467f19ca7e on cut/b2-piece-1c-step-3-recovery-offer. Porcelain was empty. ls-remote gave the same hash. Commit 42492c19 was present in D:/wt/recov, so no fetch.

**Step 1, disk.** `df -m /c /d` before the work: C: 48,522 MB free, D: 76,594 MB free. After the runs: C: 48,514 MB, D: 76,234 MB. Both are above the floors.

**Step 2, the count at 3989179e.**
- Commands:
  - `bash D:/wt-data/recov-am74/r-01-count.sh 3989179e`, rc 0, output r-01-count-3989179e.txt. The script was run unchanged.
  - The script prints no whole. I counted the whole by a script of my own, r-05-whole.sh in D:/wt-data/recov-p2. It applies the script's per-file command, `git diff --numstat 97e2156d...<head>` with the script's exclusions, over the union of the form's group files. That union is the 29 literal files (`git grep -l 'skp/0\.17'` at 97e2156d), the Amendment 74 item 6 group files, `page.rs` and the ADR-037 file.
  - Check of the method: at 8a6ab2d3 it gives 5,497 lines over 46 files, the figure of Amendment 74 item 6, when KNOWN-LIMITATIONS.md (3+3 lines, Part 2's records group) is left out. So the method reproduces the form's number.
- Group figures at 3989179e, with the form's figures:

| Group | Count | Figure or range |
|---|---|---|
| kernel product, 4-file | 1,636 | figure 1,620, class 8 recorded in Amendment 74 item 5, range 1,629 to 1,636 |
| kernel product, 3-file | 1,634 | same figure |
| kernel tests | 1,495 | figure 1,510 |
| protocol | 331 | figure 335 |
| shell product | 403 | figure 528, Amendment 78 range 401 to 413 |
| shell tests, list | 628 | figure 550, Amendment 78 range 618 to 637 |
| shell tests, larger count | 646 | Amendment 78 range 636 to 655 |

- Whole at 3989179e: 5,706 lines over 47 files with KNOWN-LIMITATIONS.md (5,700 over 46 without it).
- Against Amendment 21 item 2 (whole at most 6,060, at most 50 files in the union):
  - Room under the lines figure is 354 (6,060 − 5,706). Part 2's budget under Amendment 10 item 6 is 860 (protocol 20, kernel product 210, tests 470, records 160).
  - If Part 2 spends its budget in full and its rewrites of Part 1 lines (about 25 to 50 by Amendment 10 item 6) count nothing, the whole ends at about 6,516 to 6,541. That is about 450 to 480 over 6,060.
  - Files: 47 now. Part 2's two new files (MANUAL-WALKTHROUGH.md, the ADR-036 file) make 49, within 50.
- I did NOT stop. The count leaves positive room, and commit R adds 111 net lines. Per Amendment 79 item 9 ("a count that would pass a figure goes to the advisor before the code"), this is for the advisor before the code dispatch.

**Step 3, commit R.**
- The six rows are in kernel/tests/recovery.rs only. No product code, no stub, no ignore, no cfg, and no test other than K-C9 changed.
- Before committing I ran `cargo test -p spatial-kernel --test recovery --no-run` in a hold (m-01-hold.txt, r-06-compile.log): rc 0, no warnings. I added this compile check so the commit would compile.
- Commit: `git -C D:/wt/recov commit -s -q -F D:/wt-data/recov-p2/r-07-commit-message.txt`, rc 0. Hash a9f17b6a71c3c9186b46b2323a4b8411c73f96a8. Subject and Co-Authored-By line are as the brief gave them, and `-s` added the sign-off.

**Step 4, red.** One command: `cargo test -p spatial-kernel --test recovery` in hold m-02-hold.txt, log r-08-red-recovery.log, rc 101.
- Result: 29 passed, 6 failed.
- All six failures are the rows' own assertions. No compile error, timeout or other panic.
- Every other test passed.
- No row lives in the crate's own test module, so no `--lib` run was needed.
- The `--no-run` compile above is the only other cargo command. No red was re-run.

**Rows, tests, files and failing assertions.** All in kernel/tests/recovery.rs. Failure lines are verbatim from r-08-red-recovery.log.
1. **K-C9 (changed).**
   - Test: `a_project_record_with_nothing_after_its_saved_mark_is_cleared_at_its_open_with_no_offer`. It replaces `a_project_record_with_nothing_after_its_saved_mark_is_not_offered`, whose name appears only in this test file and in older state files.
   - It builds a header, a step, a saved-here mark and a torn last line. It asserts that the open lists nothing and the folder is gone. Then the open steps at 0.35 (the value the save writes) and saves, and the last line of the project's history must be the mark.
   - Red: `panicked at kernel\tests\recovery.rs:404:5:` / `the record's folder is gone`.
2. **K-C30.**
   - Test: `a_project_record_damaged_before_its_end_is_not_cleared_and_is_listed_with_discard_only`.
   - Fixture: a header, s1, a mark, a refused line ending in LF, and s2. Asserts one entry with `CannotBeOffered{NoStep}` and byte-identical files.
   - Red: `panicked at kernel\tests\recovery.rs:782:5:` / ``assertion `left == right` failed`` / `  left: []` / ` right: ["6f2f8d7ad578ef085f14907899af9493"]`.
3. **K-C31.**
   - Test: `discarding_a_projects_record_removes_its_unsaved_twin`.
   - Asserts that the record's folder and the twin's folder are both gone after a Discard.
   - Red: `panicked at kernel\tests\recovery.rs:811:5:` / ``assertion `left == right` failed`` / `  left: (false, true)` / ` right: (false, false)`.
4. **K-C32.**
   - Test: `recovering_a_projects_record_removes_its_unsaved_twin`.
   - Asserts that after a Recover at the open the record stays and the twin is gone.
   - Red: `panicked at kernel\tests\recovery.rs:826:5:` / ``assertion `left == right` failed`` / `  left: (true, true)` / ` right: (true, false)`.
5. **K-C33.**
   - Test: `clearing_a_projects_record_at_its_open_removes_its_unsaved_twin`.
   - The record is header, s1 and a mark. The open lists nothing, and both folders must be gone.
   - Red: `panicked at kernel\tests\recovery.rs:841:5:` / ``assertion `left == right` failed`` / `  left: (true, true)` / ` right: (false, false)`.
6. **K-C39.**
   - Test: `a_projects_folder_with_no_history_is_cleared_at_its_open`.
   - Fixture: the project's folder keeps `locations.json` and a `history.jsonl.tmp-0123` file, with no `history.jsonl`. Asserts that the open lists nothing and the folder is gone.
   - Red: `panicked at kernel\tests\recovery.rs:958:5:` / `the folder is gone`.
- New helper `its_unsaved_twin(s, hex)`: an `unsaved-` record holding the project record's first two lines and its `locations.json`, byte for byte.
- Each row's doc comment records its mutation from the form's table and its expected failure.
- Rustfmt: `rustfmt --check --edition 2021 kernel/tests/recovery.rs` has no diff.

**Step 5, checks.**
- `git diff --numstat 3989179e HEAD`: `119 8 kernel/tests/recovery.rs`, one test file.
- Count at a9f17b6a by the same script (r-09-count-a9f17b6a.txt): kernel product 1,636 (4-file) and 1,634 (3-file), kernel tests 1,606 (+111, within the 1,980 together figure), protocol 331, shell product 403, shell tests 628 and 646.
- Whole at a9f17b6a (r-10-whole-a9f17b6a.txt): 5,817 lines over 47 files (5,811 over 46 without KNOWN-LIMITATIONS.md). Room under 6,060 is now 243.
- Porcelain is empty. HEAD is a9f17b6a, and the remote branch is still at 3989179e (nothing pushed).

**Departures and observations (nothing chosen, nothing stopped):**
- Amendment 10 item 3 says Part 1 built K-C9's fixture as Amendment 4 item 8 describes it, with the torn last line, and that Part 2 changes only its name, assertions and mutation. The branch's K-C9 at 3989179e had no torn line (`saved(&s, 1, 0)` only). I wrote the row as item 8 defines it, so the torn line now sits in the fixture. If the advisor reads item 3 as a bar on that, the line needs a ruling.
- The map's section 4 item 5 (twin search and a record this run holds) is withdrawn by Amendment 79 item 7. I found no other place where the form and the map disagree.
- The red run cannot reach K-C9's last steps (the step, the save and the mark), because it stops at the folder assertion. They are first proved at green.
- The new commit's trailer contains the author's email, added by `-s` from git config (not typed by me). I left it out of this report.

**Files read.**
- The exported form form-79.md at 42492c19:
  - Amendment 79 whole.
  - Amendment 10 items 1 to 7.
  - Amendment 4 items 1 to 8 (item 8 in full), and Amendments 6 (items 10 to 25), 7 and 8, plus Amendment 9 items 1 to 6, for the rows' definitions.
  - Amendment 21 item 2, Amendment 74 items 5 and 6, Amendments 76 to 78.
  - §2.11 and Amendment 2 N-8.
  - A grep for K-C9, K-C30 to K-C33 and K-C39 found no later amendment that changes them.
- map.md, the custodian's message, whole.
- `D:/wt-data/recov-am74/r-01-count.sh`, whole.
- In D:/wt/recov:
  - .claude/agents/worker.md.
  - kernel/tests/recovery.rs, whole.
  - kernel/tests/recovery_crash.rs, the K-C3 section.
  - kernel/src/recovery.rs, the probe, judge, scan, listing, discard and recover parts.
  - kernel/src/session_history.rs, record_step, adopt_project, mark_saved_here, recover_bytes and read_line.
- The 1c form at commit 0bcf5434, §2.11, for the counting command.
- Counting scripts, numstat output and git file lists for 8a6ab2d3 and 97e2156d.
- I did not read C:/dev/spatial-ide (the worker definition was read from the checkout's own copy), D:/wt/sit-v02, any other D:/wt folder or any transcript.

My data files are in D:/wt-data/recov-p2: r-01-count-3989179e.txt, r-02-count-whole-3989179e.txt, r-03/r-04/r-05 scripts, r-05-numstat-*, r-06-compile.log, r-07-commit-message.txt, r-08-red-recovery.log, r-09, r-10, m-01-hold.txt and m-02-hold.txt. r-03 to r-05 are my own whole-count scripts: r-03 and r-04 were earlier tries that did not reproduce 5,497, and r-05 is the one that does.

REPORT PATH: state/consults/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-rows-red-worker-report.md

Model observed: Claude Sonnet 5.5 (claude-sonnet-5-5). No override and no context handoff received or produced.

Pre-gate self-check (the four classes):
- Cross-module code: none; the rows call the kernel's existing public methods through the file's own helpers.
- Completion claims: every claim above points to a log or a commit.
- User-facing messages: none changed.
- Required tests: each of the six reached its intended assertion, except the later steps of K-C9, which are named above.

No call was refused.
