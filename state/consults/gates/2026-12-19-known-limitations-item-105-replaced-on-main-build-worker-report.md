KL105 MAIN: PUBLISHED 781fe776852882764c709392c95e832b2bc725c6; base 4f0a6c6160c778b67d2e421573ba9e46ab1401c6; KNOWN-LIMITATIONS +3/-3; files 1; head figures equal; 104 lines 1; 105 lines 1; commits 1; cites exit 0

- Fetch done. M = 4f0a6c6160c778b67d2e421573ba9e46ab1401c6.
- Base script w-01-base.sh, log w-01-base.log whole: `form-rc=0`, then the sha256 0e5c9661...3fd1, then `base equal`.
- Worktree add: the last line was "HEAD is now at 4f0a6c616 docs: ADV-2026-12-19-07, -08 and -09 filed; ...". The worktree is D:/wt/kl105-main.
- Apply script: D:/wt-data/kl105-1219/w/w-02-apply.mjs. It is too long to paste whole, and the file holds it. It does what the brief lists: fence extraction by four-backtick lines (exactly 2 marker lines), figure asserts, 105 at line 640, line 642 as a comment, head build, `check` and `write` modes. Each printed line is "got X / form Y -> equal|differs".
- `check` log (w-02-check.log), all "equal" and ending `rc=0`. Key lines:
  - fence: 3 lines, 3932 bytes, sha256 ccfacdbf...81f4
  - base: 642 lines, 346473 bytes, sha256 0e5c9661...3fd1
  - 105 at line 640
  - head: 642 lines, 347925 bytes, sha256 e613fa87...9e6c
- `write` log (w-03-write.log): all "equal", including the re-read of the base's sha256 before the write, then `write: done`, `rc=0`.
- Step 2 checks (w-04-checks.mjs, w-04-checks.log): numstat `3 3 KNOWN-LIMITATIONS.md`, and lines 642, bytes 347925 and the sha256 read again from the written file, all equal. The count of `104. **` lines is 1 and the count of `105. **` lines is 1. rc=0.
- Step 3 (w-05-cites.log): `verify:cites PASS — every rooted (in-tree) path:line reference across 5961 file(s) resolves. (310 loose reference(s) advised above.)`, rc=0.
- Step 5 (w-07-post.sh, w-07-post.log): numstat M...HEAD gives `3 3 KNOWN-LIMITATIONS.md` (equal), and `rev-list --count M..HEAD` gives 1 (equal). The commit was made with -s and carries the Co-Authored-By trailer.
- Publish: the push ran alone and succeeded. ls-remote gives `781fe776852882764c709392c95e832b2bc725c6 refs/heads/cut/known-limitations-item-105-replaced-on-main`. `git status --porcelain` printed nothing.
- Floors: at the start, C: above the floor and D: above the floor. At the end, C: above the floor and D: above the floor.
- Files read: the form, in D:/wt/kl105-main; the ruling -09, as a copy in w; KNOWN-LIMITATIONS.md, by script. I did not open -08.
- Paths needed and not given: none.
- Departures from the brief or the form: none. The form and the brief did not differ. The fence-marker check is "exactly 2 lines of four backticks", which covers "no third such line follows".
- No build, test, npm command or app start. No pull request and no gh call.

REPORT PATH: state/consults/gates/2026-12-19-known-limitations-item-105-replaced-on-main-build-worker-report.md

No call was refused.
