# PR 370, the recovery offer: the two replacements of ADV-2026-12-10-07 committed at e42bb55a, the worker report

*Filed by the custodian. The report of the worker (Sonnet) that made the words commit of ADV-2026-12-10-07 on the branch of PR 370; by the facts script its first call was at 2026-12-10T04:20:34.362Z and its last at 2026-12-10T04:30:42.278Z, on claude-sonnet-5-5 alone, its calls Bash 32, Write 2, SubagentHandback 1; the 16 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T04:32:10Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (3165 bytes, sha256 08adb00d51595a77f8b2530406947a883cb63deb8ea1ac70f41407f0796ac535). Nothing is changed. This script read the file at the commit: it has the sha256 prepared before the dispatch, and no other file changes.*

---

WORDS COMMITTED at e42bb55abf397f0db12152130d338f3185483201, pushed; 2 of 2 replacements, the file's hash as prepared

Pre-checks: disk C: 47848 MB, D: 81035 MB (both above the floors). HEAD equalled H, the status was clean, and origin/cut/b2-piece-1c-step-3-recovery-offer equalled H. pairs.json measured 1064 bytes with sha256 92c1e9208f482815cae6f63e5c607261b1eb8fff5f5d8ec652a1e0dbe35ecac4, as stated.

Steps
1. w-01-apply.mjs, output in w-02-apply.txt. N-1 and N-2 each matched once and were applied. Each `new` stands once, there is no CR, and the result is 279866 bytes with sha256 a2b1daa0c4018c5f1d1d3fa3d2d454fb338a6e9b0016f0cdf47c3f2596604bd8, equal to `files`. The file was written after those checks.
2. w-03-diff.txt. The numstat, verbatim: `2	2	KNOWN-LIMITATIONS.md`. Only that file changed.
3. I read bullet 3 of item 76 and the "Bullet 7:" part of the comment, once, in place. Nothing fails to join. Bullet 3's second sentence now reads "It also counts as one after a save made there while the project's earlier offer was unanswered or another window of the app held its history (item 70), until a later save there without either." The next sentence, "Its changes are offered at a start, under the data file's name.", follows from it. The Bullet 7 text I read runs on into "Bullet 8:" without a break. I did not re-read the clause from the second replacement, because the 3000-character cut of w-03-diff.txt ended before the comment line's changed part.
4. Checks, run in D:/wt/recov:
   - w-04-cites.txt: EXIT=0. Last line: `verify:cites PASS — every rooted (in-tree) path:line reference across 4328 file(s) resolves. (320 loose reference(s) advised above.)`
   - w-05-quotes.txt: EXIT=0. Last line: `verify:quotes PASS — 184 checked, 152 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 955 ruling cites resolved, 0 ruling-cite errors.`
   - w-06-claims.txt: EXIT=0. Last line: `verify:test-claims PASS — all 1069 claimed test(s) across 311 file(s) exist or are planned, superseded or withdrawn (27 planned, 16 superseded, 17 withdrawn, advisory).`
5. Message file w-07-msg.txt, written with the Write tool. The commit was made with `git commit -s -F`, so git added one Signed-off-by trailer and I typed none. Commit e42bb55a: 1 file changed, 2 insertions, 2 deletions.
6. The push was its own call, not forced: d30a1681..e42bb55a.
7. End state: HEAD and origin/cut/b2-piece-1c-step-3-recovery-offer both read e42bb55abf397f0db12152130d338f3185483201, and `git status --porcelain` printed nothing.

Departures from the brief: I read pairs.json inside the script, as the brief says. Two of my wait commands ran past the foreground timeout and went to the background. Nothing else.

Files read: pairs.json (by the script), KNOWN-LIMITATIONS.md (by the script, and lines of item 76 and its comment through sed and grep), and my own w-02 to w-06 outputs. I read no transcript and no file under a temp folder.

REPORT PATH: state/consults/2026-12-10-b2-piece-1c-step-3-recovery-offer-words-after-the-second-narrow-gates-worker-report.md

No call was refused.
