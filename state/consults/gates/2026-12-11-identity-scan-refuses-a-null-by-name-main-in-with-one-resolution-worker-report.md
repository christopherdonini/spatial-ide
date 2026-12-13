# PR 371 takes main in at 1b335dee by one resolution: the merge 2bcd3d1f, pushed

*Filed by the custodian. The report of the worker (Sonnet), PR 371 takes main in at 1b335dee with the one resolution of ADV-2026-12-11-14 item 2; by the facts script its first call was at 2026-12-11T08:20:05.681Z and its last at 2026-12-11T09:32:34.632Z, on claude-sonnet-5-5 alone, its calls Bash 36, Write 2, SubagentHandback 1; the 18 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-11T09:37:41Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (5198 bytes, sha256 03730cbf3d92f8896b1d40a9c5809a42c970c56579557dd7b806467adbde8e20). Nothing is changed.* *The custodian's own check of the merge, by script: its parents are 73f95dd8 and 1b335dee; against 1b335dee it changes 6 files, 545 lines; `engine/src/dataset.rs` there has sha256 8b6f9ea0c77135d575a3d5c84dfe63d65657d25d3fcc9e97e26602fd0132b05a.*

---

NULL MAIN IN: PUSHED 2bcd3d1f8fd6bc6673cecec6d56b978303e6c5a1, the merge commit 2bcd3d1f8fd6bc6673cecec6d56b978303e6c5a1; runs green 2 of 2

Preconditions: HEAD = PIECE 73f95dd8..., porcelain empty, origin branch = PIECE, M is a commit, dataset.resolved.rs sha256 8b6f9ea0...b05a and 130402 bytes. df at start: C: 46293 MB free, D: 166608 MB. df after the runs: C: 46381 MB, D: 147283 MB, both above the floors.

Steps
1. merge-tree (w-01): tree 8ae1bbca586d0bec60c5d7aea9a8623f1c12e1b2, one conflicted file, engine/src/dataset.rs. As expected.
2. merge --no-ff --no-commit M (w-02): only engine/src/dataset.rs conflicted (UU). I copied dataset.resolved.rs over it and ran git add on that one file.
3. Check script w-03-check.sh, output w-03. New tree b6f0f62cfabb1c4a54b873fe7651f567ec8255a0.
 (a) paths differing from the step-1 tree: engine/src/dataset.rs only.
 (b) blob sha256 8b6f9ea0c77135d575a3d5c84dfe63d65657d25d3fcc9e97e26602fd0132b05a, equal to the given file.
 (c) marker lines added vs M: 0. Tree count 21, M count 21.
 (d) new vs M hunk headers (these are PIECE's changes):
  @@ -95 +95,3 / -2140,4 +2142,6 / -2145 +2149 / -2158,4 +2162,4 / -2176 +2180 / -2190,0 +2195,19 / -2246 +2269 / -2262,0 +2286,3 / -2283 +2309
  PIECE vs base hunks, the same set at shifted offsets: -95 / -2121,4 / -2126 / -2136,4 / -2154 / -2168,0 +2173,19 / -2224 / -2240,0 / -2261.
  New vs PIECE hunk headers (M's changes plus the two resolved lines): -1159 / -1168 / -1181 / -1535 / -1539 / -1861 / -1866 / -1992,0 +2004,8 / -2131 +2150 / -2133 +2152,4 / -2599,0 +2622,37.
  M vs base hunks, same set: -1157 / -1166 / -1179 / -1533 / -1537 / -1859 / -1864 / -1990 / -2127 +2146 / -2129 +2148,4 / -2573 +2596,37.
  The hunks at 2150 and 2152 are the resolved lines. Everything else matches the base-to-PIECE or base-to-M hunks. All four checks pass.
4. Commit 2bcd3d1f8fd6bc6673cecec6d56b978303e6c5a1, message from w-04-msg.txt (Write tool), `commit -s -F`. Parents: PIECE 73f95dd8 and M 1b335dee.
5. Build check: the warm-up build compiled, so no line outside the hunk needed a change.

Step 6 runs (holds shared, all hold lines in m-01-hold.txt and m-02-hold.txt)
| Run | Hold start / end | Exit | Log | Passed / failed / ignored |
| (a) cargo test --locked -p spatial-engine -p spatial-kernel --no-run | held from 08:15Z (the log mtime is 2026-12-11 09:48:15 local); I did not capture the exact hold start time | 0 | w-06a-norun.log, rc in w-06a-rc.txt | not applicable, build only |
| (b) cargo test --locked -p spatial-engine -p spatial-kernel | log mtime 2026-12-11 10:24:06 local; exact start not captured | 0 | w-06b-test.log, rc in w-06b-rc.txt | 1095 / 0 / 69 summed over the 119 result lines, 0 failed |
Each test binary's result line is in w-06b-test.log; every one reads "test result: ok". Examples: engine lib 227 passed, kernel lib 201 passed with 1 ignored, identity_null_refusal 6 passed, identity_null_refusal_scan_count 1 passed, lod_tier_builder 23 passed with 3 ignored (594 s), the two doc-tests 0 passed. The hold files show MACHINE_HOLD then MACHINE_RELEASED for both holds. Run (a) waited behind another project's turn before it started; I did not read that project's lines.

Step 7 verify scripts, each in its own call:
- verify-cites.mjs: exit 0, PASS, 5018 files resolved, 330 loose references advised (w-07a-cites.log).
- verify-quotes.mjs: exit 0, PASS, 272 checked (w-07b-quotes.log).
- verify-test-claims.mjs: exit 0, PASS, all 1197 claimed tests exist or are planned, superseded or withdrawn (w-07c-claims.log).
Nothing failed, so no merge-cause question arises.

Step 8: one push, no force. Output: 73f95dd8..2bcd3d1f. The PR was not touched.

Step 9
- HEAD = origin/cut/identity-scan-refuses-a-null-by-name = 2bcd3d1f8fd6bc6673cecec6d56b978303e6c5a1. Porcelain is empty (0 lines).
- log -3: 2bcd3d1f (parents 73f95dd8, 1b335dee); 1b335dee (parents 47f489d5, no second parent shown); 47f489d5 (parents 6d4b3122, 566231f7).
- Numstat of the merge against parent 1 (PIECE... see note): `git diff --numstat HEAD^1 HEAD` is 1294 files, +160193 -1202. That is main's drift since PIECE's base, not the merge's own content. Its first lines are state/drafts and state/gate-log.json, and the code files include engine/src/dataset.rs 69/10.
- Against parent 2 (M): `git diff --numstat HEAD^2 HEAD` is 6 files, +525 -20, the piece's own changes, including engine/tests/identity_null_refusal.rs 201/0, engine/tests/identity_null_refusal_scan_count.rs 49/0, kernel/tests/skp_admission_remediation.rs 65/1. I saw only the last 3 of the 6 rows plus the totals; I did not list the other three.

Files read: the given dataset.resolved.rs (hashed and copied, not opened), my own logs, git output. Departures: none from the order or content. Small ones: I built the check script as w-03-check.sh in my folder, and the first attempt at reading the verify results used a tail form that failed, which I redid with `tail -n`. I did not record the holds' start and end clock times beyond the log mtimes above.
Off-scope noticed: none acted on.

REPORT PATH: state/consults/gates/2026-12-11-identity-scan-refuses-a-null-by-name-main-in-with-one-resolution-worker-report.md

No call was refused.
