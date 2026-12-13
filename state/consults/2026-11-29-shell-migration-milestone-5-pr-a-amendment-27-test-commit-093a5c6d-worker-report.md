This is the custodian's filing note, 2026-11-29: milestone 5's PR A, the branch cut/shell-migration-milestone-5-pr-a: the worker's report on its one commit under the form's Amendment 27, 093a5c6da71633c0bc6b969f918a8746b5ccb1b2, in D:/wt/m5a with its logs in D:/wt/m5a-logs. Dispatched at 2026-11-29T20:41:04Z (the same dispatch line names it) and received at 2026-11-29T20:50:34Z; its run from the facts script only (ADV-2026-11-26-02): 2026-11-29T20:40:54Z to 2026-11-29T20:50:07Z, 26 records on claude-sonnet-5-5; Bash 32, SubagentHandback 1; main-checkout calls: 16 as the shell's starting folder. The commit's sign-off line is a known record note. It takes no gate-log row.

Below the rule, the report as handed back (saved by Write with the harness's indent removed; 3950 bytes, sha256 ef1067a61edc2bc8b8572b1624dbc4de218246548febd176a86696fab4914471), byte for byte.

---

COMMIT 093a5c6da71633c0bc6b969f918a8746b5ccb1b2 pushed
numstat: e2e/README.md 1/1; e2e/conditions-baseline.mjs 6/5; e2e/conditions.mjs 4/4 (all under frontends/shell; 11 added, 10 removed)

Before checks: HEAD and origin both f1a32558196209a0e276726501a261fcd5c94cde after fetch; branch cut/shell-migration-milestone-5-pr-a; porcelain empty. Disk before the heavy run: C: 41760 MB, D: 57986 MB.

Pairs (script D:/wt/m5a-logs/wk2-apply-1.mjs, log wk2-01.log; Old/New byte-copied from the narrow read and the ruling's fence; every Old once-count 1; no two pairs on one line, so no overlap with item 4):
- E-1a conditions-baseline.mjs:161 (new line :162, indent "  " on both Old line and the read's New, no departure)
- E-1b conditions-baseline.mjs:171
- E-2 conditions-baseline.mjs:153
- D-1 conditions.mjs:127
- D-2 conditions.mjs:5 and conditions-baseline.mjs:5
- D-3 conditions-baseline.mjs:15
- D-4 conditions.mjs:17 and e2e/README.md (one line)
- ruling item 4: conditions.mjs:210 and conditions-baseline.mjs:245 (once in each)
(Lines after the script ran; baseline lines after :161 shifted by +1.)

sha256 before then after:
- conditions-baseline.mjs fbd430413c2fc244160551491d3d301e2dfb5ff64c896919feb05087b68a9efe then 472e670fcd7ef6da04bb5b7883dd948358d4f84e8eb52c4ccf299404c23e4eae
- conditions.mjs 47b2bab03f7955c7241eb053cb3b72071b704a5b1596c06abb919ed41a4b155b then 8463bf1c9c907af8df15c2f4162bb42e9ae82d0e69263cbc8b7726a0bf392c7e
- README.md 3397c7099dc5074ac9bde41cc6c576a2229a6ee55fefec813e3718b9a6c37f3e then 2ba5be78b380c98433aa380cec2979aecd95bea9dd9229f794a24ab3bf170a5c

Checks (all before the commit):
- node --check on both suites: rc 0 each.
- frontends/shell `node --test e2e/residencyTrace.test.mjs`: rc 0, pass 1 fail 0.
- frontends/shell `npm run verify` in a shared hold (log wk2-04.log): rc 0. residency-trace 76 passed 0 failed; citation-integrity 30 passed 0 failed; the last two suites pass 5 and pass 7, fail 0.
- Root `node --test "scripts/plan/*.test.mjs" "scripts/hooks/*.test.mjs" "scripts/evidence/*.test.mjs"` (wk2-02.log): rc 0, 623 pass 0 fail.
- `node scripts/plan/verify-test-claims.mjs` (wk2-03.log): rc 0, PASS, 901 claimed tests across 293 files.
- `git diff --numstat` of the commit: the three files above.

§7's own count (`git diff --numstat 6bc40126...HEAD`, README and MANUAL-WALKTHROUGH excluded), after the commit: added 2446; added plus removed 2576. The conditions suites in it: conditions-baseline.mjs 265/0, conditions.mjs 230/0, and the other frontends/shell files unchanged by this commit. I edited no record. The ruling's own figure for PR A was 2,575 of 3,094, and the count before this commit was not re-run by me. The commit moves added plus removed by +1 (11 added, 10 removed) from the read's figure, so 2,576 is the new total under that reading.

Commit message (whole): subject `test: milestone 5 PR A, Amendment 27: the narrow read's E-1, E-2, D-1 to D-4 and ADV-2026-11-29-19 item 4`. Its body says each Old and New was byte-copied from the filed narrow read of f1a32558 and the ruling's fence, each Old standing once. It lists E-1 (two pairs) and E-2 in conditions-baseline.mjs; D-1 in conditions.mjs; D-2 in both suites; D-3 in conditions-baseline.mjs; D-4 in conditions.mjs and e2e/README.md; and the item 4 pair in both suites. It says only test code, comments and the e2e README change, and carries the Co-Authored-By trailer for Sonnet 5.5, plus the `-s` Signed-off-by. The full text is in D:/wt/m5a-logs/wk2-msg.txt.

Remote head after push (fetched): origin/cut/shell-migration-milestone-5-pr-a = 093a5c6da71633c0bc6b969f918a8746b5ccb1b2. Final porcelain: empty.

Departures and stops: none. The ruling filename was found by grep on state/directives. One note: the machine hold waited about 3 minutes for another project's turn, then ran; verify finished green. No app, e2e, cargo or install was started. The model I ran as was Sonnet 5.5, with no override and no handoff.
