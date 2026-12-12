# G-ST (strings-g-st-status-line-words): line 448 of residencyStatus.ts takes the reviewer's line, the worker's report

*Filed by the custodian. The report of the worker (Sonnet), G-ST's one-line commit by the advisor's ruling ADV-2026-12-12-17 (`state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-17-g-st-the-comment-line-448-the-reviewers-line-one-worker-commit-no-narrow-read-for-it.md`), items 1 and 2, which published 6046716c; by the facts script its first call was at 2026-12-12T11:44:45.558Z and its last at 2026-12-12T11:45:20.796Z, on claude-sonnet-5-5 alone, its calls Bash 12, Write 4, SubagentHandback 1; the 6 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-12T11:46:09Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (2486 bytes, sha256 19210346970aa317de2fe91e6d4c0da55482c76d36cd0960f58dd17a50e28ee9). Nothing is changed.*

*The custodian's check by script at filing, by the ruling's item 3: origin's branch is at 6046716c, whose parent is 0d6e07c4, the head both full gates read. The commit's whole difference is one file, `frontends/shell/src/residency/residencyStatus.ts`, with one line added and one removed, in one hunk at line 448. The new line is byte for byte the replacement line in the reviewer's filed report (`state/consults/gates/2026-12-12-strings-g-st-status-line-words-build-reviewer.md`). The file keeps its 507 lines, and every other line is unchanged. The draft pull request 406 is open at 6046716c, and its body lists the commit. By the ruling there is no re-gate and no narrow read. The report is filed as it came.*

---

G-ST LINE 448: committed 6046716c3f314d7b57c86552548af1d21ec41e54, published: yes

Step 1 checks (output in D:/wt-data/gst-1212/w2/checks.txt):
- rev-parse HEAD: 0d6e07c46206bf552c502fbd3ced77e9657e2a45, rc=0
- ls-remote: 0d6e07c46206bf552c502fbd3ced77e9657e2a45 refs/heads/cut/strings-g-st-status-line-words, rc=0
- status --porcelain: empty, rc=0
- cat-file -t 8cbc8a95...: commit, rc=0

Script log (line448.log), verbatim:
{"old":" * frame, so nothing is drawn; its second holds because opening the file again stops the old session","new":" * frame, so nothing is drawn; its second holds for a file opened directly, because opening the file again stops the old session","lines":507,"bytesBefore":40451,"bytesAfter":40479}
rc=0

Diff (diff.txt), verbatim:
1	1	frontends/shell/src/residency/residencyStatus.ts
rc=0
diff --git a/frontends/shell/src/residency/residencyStatus.ts b/frontends/shell/src/residency/residencyStatus.ts
index a1ef45c1..1e5ddd90 100644
--- a/frontends/shell/src/residency/residencyStatus.ts
+++ b/frontends/shell/src/residency/residencyStatus.ts
@@ -448 +448 @@ const SETTLED_PARTIAL_WITHIN_BUDGET_TEXT =
- * frame, so nothing is drawn; its second holds because opening the file again stops the old session
+ * frame, so nothing is drawn; its second holds for a file opened directly, because opening the file again stops the old session
rc=0

Commit: 6046716c3f314d7b57c86552548af1d21ec41e54
Subject: docs: G-ST: residencyStatus.ts line 448 takes the reviewer's line (ADV-2026-12-12-17 items 1 and 2)
Stat: frontends/shell/src/residency/residencyStatus.ts | 2 +-; 1 file changed, 1 insertion(+), 1 deletion(-)

Publish (masked):
To https://github.com/<owner>/spatial-ide.git
   0d6e07c4..6046716c  cut/strings-g-st-status-line-words -> cut/strings-g-st-status-line-words
ls-remote: 6046716c3f314d7b57c86552548af1d21ec41e54	refs/heads/cut/strings-g-st-status-line-words
After: porcelain empty; HEAD 6046716c3f314d7b57c86552548af1d21ec41e54.

Files written (all in D:/wt-data/gst-1212/w2): line448.mjs, msg.txt, checks.txt, line448.log, diff.txt, commit.txt. Tracked file changed: D:/wt/gst/frontends/shell/src/residency/residencyStatus.ts (line 448 only).
Departures from the brief: none (checks and commit steps each ran as one combined Bash call writing to a file, with exit codes printed).
Model: Sonnet 5.5; no override; no handoff.

REPORT PATH: state/consults/gates/2026-12-12-strings-g-st-status-line-words-line-448-worker-report.md

No call was refused.
