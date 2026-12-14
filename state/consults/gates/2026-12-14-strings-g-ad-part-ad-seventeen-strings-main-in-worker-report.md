# G-AD, the Part AD strings: the main-in worker's report, the merge of main 86751693 into the build head 525fa076

*Filed by the custodian. The report of G-AD's main-in worker under ADV-2026-12-12-25 items 2 and 8: main changed the walkthrough, a path of the piece, since its merge base 3d57414b (G-N1's merge, 614b2bd9). By the facts script its first call was at 2026-12-14T16:13:23.084Z and its last at 2026-12-14T16:15:27.005Z, on claude-sonnet-5-5 alone, its calls Bash 16, Read 2, Write 2, SubagentHandback 1; the 8 entries the facts script lists as in the main checkout are all by the shell's starting folder only. Received before 2026-12-14T16:15:47Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (1770 bytes, sha256 45d08d463aed851dbc0c6476a8165592f9a8fa443e70f9aaf0e83abe5a3deea7). Nothing is changed.*

---

PR 412 MAIN-IN AT 525fa076: PUBLISHED 5483ddee0e6fb124369788a2b225f4005adab67c; tree T yes; conflicts none; cite check exit 0

Step 1 (w-01-entry.txt): HEAD = A; status empty; branch cut/strings-g-ad-part-ad-seventeen-strings; ls-remote = A; fetch rc=0; origin/main = M (867516937268c4d04e25ec9f841d0c5c28acede3); merge-tree = T alone (05a0243bebd7fba4a41e2eb2e99c59812a2edecf).

Step 2 merge (rc=0), verbatim: "Auto-merging frontends/shell/MANUAL-WALKTHROUGH.md" / "Automatic merge went well; stopped before committing as requested". Checks: write-tree = 05a0243bebd7fba4a41e2eb2e99c59812a2edecf (T); lockfile diff --cached printed nothing. Commit rc=0.
Merge commit lines: H 5483ddee0e6fb124369788a2b225f4005adab67c; HEAD^1 525fa076fbcc25e18b0c53b1c45a5ac485150a9a; HEAD^2 867516937268c4d04e25ec9f841d0c5c28acede3; tree 05a0243bebd7fba4a41e2eb2e99c59812a2edecf.

Step 3: verify-cites exit 0; last line: "verify:cites PASS — every rooted (in-tree) path:line reference across 5321 file(s) resolves. (307 loose reference(s) advised above.)"

Step 4: push ok (525fa076f..5483ddee0). ls-remote: 5483ddee0e6fb124369788a2b225f4005adab67c refs/heads/cut/strings-g-ad-part-ad-seventeen-strings. Porcelain after: empty.

Files written (all in D:/wt-data/gad-mainin-1214/w): w-01-entry.txt, w-02-merge.txt, w-03-check.txt, w-04-cites.txt, f-msg-merge.txt. No report file written (the brief's REPORT PATH is not written; the report is this message).

Departures: (1) my step-1 command began with a stray cd into D:/wt/gad, though the brief said no cd; it changed nothing. (2) I read only the first five lines of the ruling file, not items 2 and 8 whole. (3) Step 2's write-tree and lockfile checks were run before the message file was written, as ordered.

No call was refused.
