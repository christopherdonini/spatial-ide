# PR 370, the recovery offer: the words of ADV-2026-12-10-05 committed at d30a1681 (Amendment 83), the worker report

*Filed by the custodian. The report of the worker (Sonnet) that made the words commit of Amendment 83 on the branch of PR 370; by the facts script its first call was at 2026-12-10T03:39:36.446Z and its last at 2026-12-10T03:55:05.646Z, on claude-sonnet-5-5 alone, its calls Bash 46, Write 4, SubagentHandback 1; the 23 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T03:55:26Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (3029 bytes, sha256 c975753035ed5e5788cbdf3fe8a100a92a349e00b458d96095ecc53655cecf5f). Nothing is changed. This script read the four files at the commit: each has the sha256 prepared before the dispatch, and no other file changes.*

---

WORDS COMMITTED at d30a168175eda789547da835f7547c7a45507477, pushed; 16 of 16 replacements, the four files' hashes as prepared

Preflight: HEAD and origin were both fa063c1c, and status was clean. No spatial-ide-shell.exe ran. Disk: C: 47879 MB free, D: 89207 MB free. pairs.json was 9854 bytes with the expected sha256.
1. w-01-apply.mjs and w-02-apply.txt: all 16 pairs ok (each old stood once, each new stands once), no CR, and the four sizes and sha256 equal `files`. Written once. Departure: the `files` entries use the key `bytes`, not `size`. I changed `v.size` to `v.bytes` in my own script before it first ran.
2. w-03-part.txt: Part AI is 14960 bytes with sha256 8d32cb2daadf77cd873f87e894552b0d1223c8e42b5de8eb9fe6fe74bf5e9977, equal to `part`.
3. w-04-diff.txt, numstat verbatim:
9	10	KNOWN-LIMITATIONS.md
1	1	frontends/shell/MANUAL-WALKTHROUGH.md
2	1	frontends/shell/src/style/document.ts
4	2	kernel/src/session_history.rs
Only the four named files changed. For the .rs and .ts files I took `git diff -U0`, kept the +/- lines, dropped the +++/--- headers, and removed lines whose first non-blank text starts with //, * or /*. Nothing was left, so every changed line there is a comment line.
4. I read the changed text in place, whole for item 76 bullets 2, 3 and 7, item 4's last sentence, item 10's new sentence and row AI7. I found no doubled sentence, wrong item number or broken list. I read item 4 and item 10 from the diff and the others from the file. I did not read the long HTML comments in full.
5. Checks, run in D:/wt/recov, each output in its own file:
- w-05-cites.txt: `verify:cites PASS — every rooted (in-tree) path:line reference across 4328 file(s) resolves. (320 loose reference(s) advised above.)` and EXIT 0
- w-06-quotes.txt: `verify:quotes PASS — 184 checked, 152 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 955 ruling cites resolved, 0 ruling-cite errors.` and EXIT 0
- w-07-claims.txt: `verify:test-claims PASS — all 1069 claimed test(s) across 311 file(s) exist or are planned, superseded or withdrawn (27 planned, 16 superseded, 17 withdrawn, advisory).` and EXIT 0
6. I wrote w-08-msg.txt as briefed and committed with `-s -F`. The commit has 4 files, 16 insertions and 14 deletions.
7. The push went through on its own call: fa063c1c..d30a1681, no force.
8. End state: HEAD and origin/cut/b2-piece-1c-step-3-recovery-offer are both d30a168175eda789547da835f7547c7a45507477, and `git status --porcelain` printed nothing.

Files read: pairs.json, the four worktree files via the script, the diff output, w-03-part.txt and the check outputs. One persisted-output preview of the diff was shown to me by the harness. I did not open the file it pointed to. I did not touch the main checkout or D:/wt/sit-v02. No transcript or temp-folder file was read.

REPORT PATH: state/consults/2026-12-10-b2-piece-1c-step-3-recovery-offer-words-after-the-narrow-gates-worker-report.md

No call was refused.
