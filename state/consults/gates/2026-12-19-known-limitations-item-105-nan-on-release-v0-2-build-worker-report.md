KL105 V02: PUBLISHED f1f035b14fe7373e5f6fcfb4adecfdb819b65272; base 23730b73d63f448380cf5ee03deb9edd7febb505; main 55429e07b51ebc550413c2b91347717a9db8edf7; KNOWN-LIMITATIONS +4/-0; files 1; head figures equal; 105 lines 1; commits 1; cites exit 0

- Fetch: V and M are the hashes above. The base script is w-01-base.sh with log w-01-base.log. The log shows form rc=0, ruling rc=0, base sha equal to 6440da4a…, and D:/wt/kl105-v02 absent before the worktree was made.
- Worktree command output: "Preparing worktree (new branch 'cut/known-limitations-item-105-nan-on-release-v0-2')", then checkout progress lines. The output was cut by head; the worktree exists and HEAD was V.
- Apply script: D:/wt-data/kl105-v02-1219/w/w-02-apply.mjs, Node standard library only. I did not paste it whole. I did not edit it after it ran.
- Check log w-03-check.log: every figure printed "equal" (fence 4 lines, 5042 bytes, sha f6b246c0…; base 660 lines, 317112 bytes; item 104 on line 262, comment on line 265, heading after the empty line; head 664 lines, 322154 bytes, sha 4e09056e…). The last lines were "ALL equal" and rc=0.
- Write log w-04-write.log: last lines were "write: file is still the base bytes: … equal", "ALL equal" and rc=0.
- Step 2: w-05-checks.sh, log w-05-checks.log, rc=0. The numstat was `4	0	KNOWN-LIMITATIONS.md`. The written file read back as 664 lines, 322154 bytes and sha 4e09056e…, each printed "equal". Lines beginning `105. **`: 1, "equal".
- Step 3: `node D:/wt/kl105-v02/scripts/plan/verify-cites.mjs`, log w-06-cites.log, rc=0. Last line: "verify:cites PASS — every rooted (in-tree) path:line reference across 3902 file(s) resolves. (267 loose reference(s) advised above.)"
- Step 5: the commit is signed off, with the message in w-07-msg.txt. w-08-post.sh, log w-08-post.log, gave numstat `4	0	KNOWN-LIMITATIONS.md` for V...HEAD, rc=0, and a commit count V..HEAD of 1.
- Publish: the push ran alone and returned the usual "Create a pull request" remote lines. ls-remote gave `f1f035b14fe7373e5f6fcfb4adecfdb819b65272	refs/heads/cut/known-limitations-item-105-nan-on-release-v0-2`. `git status --porcelain` printed nothing. I opened no pull request and made no gh call.
- Floors: C: above the floor and D: above the floor, both before the worktree was made and at the end.
- Files read: w-form.md and w-ruling.md (copies from M, in w), D:/wt/kl105-v02/KNOWN-LIMITATIONS.md (by the scripts), and my own logs.
- Paths needed and not given: none.
- Departures from the brief or the form: none. The form says "ac795b05ea35b19d75348739de4eaccb7d461330" for its drafting main, and M is now 55429e07…, which is later. The form's two files exist on M, so I used M as the brief says.

REPORT PATH: state/consults/gates/2026-12-19-known-limitations-item-105-nan-on-release-v0-2-build-worker-report.md

No call was refused.
