# PR 370, the recovery offer, Part 2: the worker's commit of the eight word pairs and of K-C51's look (ADV-2026-12-07-18 item 17); pushed at 5c1ad536

*Filed by the custodian through a script from the final message of the worker (Sonnet, at high effort); by the facts script its first call was at 2026-12-07T09:13:28.456Z and its last at 2026-12-10T00:44:06.916Z, on claude-sonnet-5-5 alone, its calls Read 16, Bash 48, Grep 2, Write 4, Edit 16, SubagentHandback 1; the 24 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T00:45:04Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (9505 bytes, sha256 14ec3366bf35d01f525a0969d3a270dbdb563ee71a7efba180261db73412ecd0). Nothing is changed. The facts script also lists one record under `<synthetic>`, which no model wrote; the custodian takes it for the harness's own notice of the spend limit. That limit stopped the worker on 2026-12-07 between its two suites, with its edits uncommitted; the custodian resumed the same agent by a message on 2026-12-10. The commit, its parent, the branch on origin, the diff against the worker's file and the result lines of the three runs were read by the custodian and are as the report says.*

---

P2 WORDS+K-C51: PUSHED 5c1ad536a71e1035434a44ab977f9ea33d491c65; M-K51 once: red

Resume note: the account's limit stopped me between (a) and (b), and the coordinator's message resumed me. Before going on I re-checked HEAD, branch, ls-remote (all at H) and the porcelain (exactly the three files). `git diff` was byte-equal to r-04-diff.txt (cmp). I read r-07 myself; (a) was whole and green, and I did not run it again. I saw (a)'s exit code, 0, in its completion notice. I ran (c) myself before the stop and saw exit 0 for both commands.

STEPS (D:/wt-data/recov-p2w holds all files named below)
1. Checks, first time: HEAD 8f35b2ab89f29a27f10efcfd6a2d2696c8f29504, branch cut/b2-piece-1c-step-3-recovery-offer, porcelain empty, ls-remote printed H. `df -m /c /d` first time: C: 48337 MB free, D: 85017 MB free. After resume: C: 47838 MB, D: 85868 MB. After the push: C: 47836, D: 85868. All above the floors (40960 / 30720).
2. Words: wrote r-02-apply.mjs (2862 bytes) before running it; `node r-02-apply.mjs > r-02-apply.log` gave rc=0. It reads Amendment 81 of the exported form, finds each pair under its `- **W<id>, ` bullet, takes Old/New from the ````text fence after the `Old:`/`New:` lines, checks Old stands once, then replaces and writes (all files LF, no CR). Output verbatim:
   - W6 kernel/src/recovery.rs old bytes 194 new bytes 195 old stands 1
   - W7 protocol/skp/SKP-V0.md old bytes 232 new bytes 410 old stands 1
   - W8 protocol/skp/SKP-V0.md old bytes 50 new bytes 123 old stands 1
   - W9 kernel/src/recovery.rs old bytes 30 new bytes 31 old stands 1
   - W10a protocol/skp/SKP-V0.md old bytes 47 new bytes 80 old stands 1
   - W10b kernel/tests/recovery.rs old bytes 30 new bytes 37 old stands 1
   - W10c protocol/skp/SKP-V0.md old bytes 107 new bytes 133 old stands 1
   - W10d kernel/src/recovery.rs old bytes 79 new bytes 148 old stands 1
   - applied 8 pairs

   r-02-diff.txt (82 lines) holds exactly eight hunks, one per pair: recovery.rs W6, W9, W10d; tests/recovery.rs W10b; SKP-V0.md W7, W8, W10a, W10c. Nothing else. I applied no C-4 pair and no suggested check.
3. K-C51's look, by Edit, in the test module of kernel/src/recovery.rs. The loop calls `gate_is_taken()`. When it finds the gate not taken, it yields `copy.exists() || own.exists()` and ends. It ends with false when HELD_FOR runs out. `freed` became `early`, and the first assertion is `!early`. The fixture, the last assertions, HELD_FOR's value (2 s) and M-K51 are unchanged. No product code changed.
4. Comments: HELD_FOR's doc and K-C51's doc rewritten (diff below). K-C51's doc now says what counts as the failure, why the green does not depend on how the threads fall, and that the red is not certain and what it depends on. "at each run" is removed from M-K51's expected failure only. The old sentence on the try-lock look went too, since it described the old look. Whole diff since H: r-04-diff.txt (162 lines).
5. Runs, each in its own shared hold (m-01, m-02 hold files; the hold was released each time):
   - (a) `cargo +1.100.0 test -p spatial-kernel` → exit 0 (from the completion notice), log r-07-kernel-test.log. 68 "test result" lines, all `ok`, none failed. The lib line reads: `test result: ok. 203 passed; 0 failed; 1 ignored; 0 measured; 0 filtered out; finished in 3.03s`. The K-C51 line reads: `test recovery::tests::recover_runs_a_projects_twin_search_only_under_the_gate ... ok`.
   - (b) `cargo +1.100.0 test -p spatial-skp` (cd D:/wt/recov) → exit 0, log r-08-skp-test.log. Result lines, verbatim:
     - `test result: ok. 33 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s`
     - `test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s`
     - `test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s`
     - `test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s`
   - (c) `cargo +1.100.0 fmt -p spatial-kernel -- --check` rc=0 (r-09-fmt.log, empty). `git diff --check` rc=0 (r-10-diffcheck.log, empty).
6. Commit: staged the three files by explicit path; the porcelain listed only them. The message went by Write to r-06-msg.txt, then `git commit -s -F` gave rc=0, commit 5c1ad536a71e1035434a44ab977f9ea33d491c65. The trailers are the Co-Authored-By line from the brief plus the `-s` sign-off line.
7. Push, in its own call: `git push origin cut/b2-piece-1c-step-3-recovery-offer` gave `8f35b2ab..5c1ad536`, rc=0. ls-remote prints 5c1ad536a71e1035434a44ab977f9ea33d491c65, equal to HEAD. The porcelain is empty.
8. M-K51 once, at the pushed head, in its own hold (m-03). I read r-05-mutate.mjs first: M-K51 makes two edits in kernel/src/recovery.rs. It removes `drop(gate)` after `remove_twins` in `adopt_bound`, and puts `drop(gate)` before the project parse in `adopt_bound`. It printed `applied M-K51`. One run: `cargo +1.100.0 test -p spatial-kernel --lib recover_runs_a_projects_twin_search_only_under_the_gate` → exit 101, log r-11-mk51.log. Result: RED. Failing lines, verbatim:
   - `test recovery::tests::recover_runs_a_projects_twin_search_only_under_the_gate ... FAILED`
   - `thread 'recovery::tests::recover_runs_a_projects_twin_search_only_under_the_gate' (30988) panicked at kernel\src\recovery.rs:1663:9:`
   - `the gate is held through step 4a, so it is not let go while a twin's folder is there`
   - `test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 203 filtered out; finished in 0.13s`

   I did not run it again. Reverted with `git checkout -- kernel/src/recovery.rs`; the porcelain is empty.
9. Free checks:
   - `node scripts/plan/verify-mutation.mjs --base 3989179e --head HEAD` rc=0 (r-12). Last line: `verify:mutation PASS — all 12 new test(s) have a recorded mutation naming them.`
   - r-01-count.sh HEAD (r-13), unchanged: kernel_product_4file 1899; kernel_product_3file 1897; kernel_tests 1712; protocol 332; shell_product 403; shell_tests_list 628; shell_tests_larger 646.
   - r-05-whole.sh HEAD (r-14), unchanged: whole_lines 6187 files 47; whole_without_KNOWN-LIMITATIONS_md_lines 6181 files 46. This is 15 above the 6,172 that the advisor's ruling gave at 8f35b2ab, and 379 under the 6,566 figure.
   - `git diff --numstat 8f35b2ab HEAD` (r-15): recovery.rs 35 added / 20 deleted; tests/recovery.rs 1/1; SKP-V0.md 4/4. Sum 65.
   - `git diff --numstat 3989179e...HEAD` (r-16): three files only, kernel/src/recovery.rs, kernel/tests/recovery.rs, protocol/skp/SKP-V0.md. Total 532 added, 51 deleted, 583 sum.

DIFF SINCE H (162 lines in r-04-diff.txt; the recovery.rs part, the only one that was not a plain pair, follows; the other files' hunks are exactly W10b, W7, W8, W10a, W10c as in r-02-diff.txt)
- Doc of HELD_FOR now reads: "How long K-C51 looks for the failure while the call waits at a lock the test holds. The failure is the gate let go too early: the look finds it not taken by `gate_is_taken` and then, in that order, finds the folder of one of the two twins still there. A correct build lets the gate go only after `remove_twins` has returned, so it never gives those two findings together, however the threads fall. The look ends when it finds the gate not taken, and runs the whole of `HELD_FOR` only while the call holds the gate."
- K-C51's doc gains: "The green does not depend on how the threads fall: a correct build lets the gate go only after `remove_twins` has returned, and by then both twins' folders are removed, as the last assertion requires, so the two findings never hold together. The red is not certain: under M-K51 the test fails when its thread takes the state lock before the call's check of the open, and the call's thread lets the gate go within `HELD_FOR`." Its M-K51 line now ends "at its first assertion: the call lets the gate go before it waits, so the test finds it not taken and a twin's folder still there."
- Code: the old try-lock loop is replaced by `let early = loop { if !gate_is_taken() { break copy.exists() || own.exists(); } if Instant::now() >= until { break false; } std::thread::yield_now(); };`. The assertion message is now "the gate is held through step 4a, so it is not let go while a twin's folder is there".
- The comment lines I wrote stay within 100 columns, and `fmt --check` passed.

FILES READ
- D:/wt/recov/.claude/agents/worker.md, whole. I read it from my checkout, because the main checkout is off limits.
- D:/wt-data/recov-p2w/read/form-81.md: Amendment 81 whole, Amendments 79 and 80 whole.
- r-05-mutate.mjs, r-01-count.sh and r-05-whole.sh, whole.
- kernel/src/recovery.rs: lines around HELD_FOR and gate_is_taken, K-C51's test and `adopt_bound`.
- r-07, r-08, r-11 and the hold files, for result lines.
- I did not read the two gate reports; Amendment 81 carried the pairs.
- I observe myself running as Sonnet 5.5 (claude-sonnet-5-5). There was no model override and no context handoff beyond the coordinator's resume message.

Pre-gate self-check (the four classes): no cross-module seam was touched; every completion claim above has a log named; no user-facing message changed except the test's assertion text and doc/spec words copied from the form; K-C51's last assertions still run (green at (a)).

Off-scope noticed, not done: the hold file for each run shows another shell of the project holding the same shared hold (`also=`); I touched none.

REPORT PATH: state/consults/2026-12-07-b2-piece-1c-step-3-recovery-offer-part-2-words-and-k-c51-look-worker-report.md

No call was refused.
