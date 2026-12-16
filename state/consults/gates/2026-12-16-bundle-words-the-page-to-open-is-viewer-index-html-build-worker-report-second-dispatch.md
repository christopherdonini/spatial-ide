BUNDLE WORDS: PUBLISHED 67cf29bd4627e5384d20fa67f9e289a996e31aba; base b40883626adc1e119a9ddbd25c300931f3b14251; +8/-7 over 3 files (15 lines by numstat; ceiling 20); checks 14 PASS, 0 FAIL; diff --check exit 0; cites exit 0; quotes exit 0

Worktree: D:/wt/bundlewords, branch cut/bundle-words-the-page-to-open-is-viewer-index-html, HEAD was BASE before the commit. I made no worktree and fetched nothing.

Step 1, w-06-left.log: HEAD equals BASE and the branch name matches. Porcelain was exactly " M KNOWN-LIMITATIONS.md", " M README.md" and " M kernel/src/bundle/mod.rs". Sizes and sha256 equal the first dispatch's figures: README 7849 bytes, ed0f96d5...; KNOWN-LIMITATIONS 329228 bytes, 469f6aa9...; mod.rs 50244 bytes, d10893ef.... It ended "LEFT: OK" and rc=0.

Step 2, w-07-checks.mjs: w-03's checks, unchanged except for two. Both changed checks, verbatim:
1. `const wholeLineOld = H[2].split('\n').filter((l) => l === oldL).length;` then `res(count(H[2], newL) === 1 && wholeLineOld === 0, 'mod.rs: New L once, no whole line equals Old L (whole-line matches: ' + wholeLineOld + ')');`
2. `res(yl.slice(0, -1).every((l) => l.length <= 100), 'KL: every changed text line of item 12 <= 100 (item 12 comment line not covered)');`
   - This is the same test as w-03's, which already left the comment line out of the 100-column check. Only its label changed. The README's changed lines are covered by a separate check, unchanged.

w-08-checks.log, whole: 14 lines of PASS, one "INFO KL changed span starts at line 151", then `CHECKS: 14 PASS, 0 FAIL` and rc=0. The README, KL and mod.rs checks, and the three "lines outside the single changed span equal base" checks, all PASS. The KL span is 4 old and 5 new lines. The mod.rs line reads "New L once, no whole line equals Old L (whole-line matches: 0)".

Step 3:
- `git diff --numstat` (w-09-numstat.log), rc=0: 5/4 KNOWN-LIMITATIONS.md, 2/2 README.md, 1/1 kernel/src/bundle/mod.rs. Those three files alone, 15 lines in all.
- `git diff` (w-10-diff.log), rc=0. The diff against BASE is the commit's diff and is shown below.
- `git diff --check` (w-11-check.log): rc=0.

`git diff BASE HEAD`, verbatim in substance (the numstat is the same as above):
- README.md, one hunk: the bullet's last two lines now read "in a browser, with your style, once the folder is served over HTTP, at `viewer/index.html` under" and "the served address, and the application does not serve it."
- KNOWN-LIMITATIONS.md, item 12:
  - New K is inserted after "`renderer/bundle-viewer`.", and the text is re-wrapped over 5 lines at the four-space indent.
  - The comment line gains clause C before ` -->`: "; ADV-2026-12-16-29 item 2 (the page to open: in `renderer/bundle-viewer/scripts/serve-bundle.mjs`, the handler passed to `createServer` adds the page name only to a path ending in a slash, "if (rel.endsWith('/')) rel += 'index.html';", and answers a path that holds no file with "res.writeHead(404).end('not found');")".
- kernel/src/bundle/mod.rs: `//!   viewer/index.html, viewer/app.js` becomes `//!   viewer/index.html, viewer/app.js, viewer/NOTICE.txt`.
The full text is in w-10-diff.log.

Step 4: commit 67cf29bd4627e5384d20fa67f9e289a996e31aba, made with `commit -s -F w-12-commitmsg.txt`. Its message is the form's subject line, one sentence of mine, and the Co-Authored-By trailer. I staged the three files by path.

Step 5, each in its own shared hold (m-01-hold.txt, m-02-hold.txt):
- verify-cites (w-13-cites.log): rc=0. Last line: "verify:cites PASS — every rooted (in-tree) path:line reference across 5564 file(s) resolves. (307 loose reference(s) advised above.)"
- verify-quotes (w-14-quotes.log): rc=0. Last line: "verify:quotes PASS — 396 checked, 364 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 982 ruling cites resolved, 0 ruling-cite errors."

Step 6, push: done in its own call. No pull request and no gh call.
- ls-remote: `67cf29bd4627e5384d20fa67f9e289a996e31aba	refs/heads/cut/bundle-words-the-page-to-open-is-viewer-index-html`
- Porcelain after the push: empty.

df -m: at the start D: had 191319 MB free and C: 98840 MB. At the end D: had 191264 MB and C: 98816 MB. Both are above the floors.

Files read: the form, w-03-checks.mjs, and the scripts I wrote. I read the logs named above. I read no other w file.
Paths needed and not given: none.
Departures from the brief or the form: none.
Not run: any build, test, cargo or npm command, and no app, e2e suite or port.
Model: I did not open any file to confirm it. By my definition I am Sonnet 5.5.
Self-check for the four classes:
- No cross-module code changed.
- Every completion claim above points to a named log.
- The only user-facing text changed is the README and KNOWN-LIMITATIONS words and one comment line. The words are the advisor's and the custodian's, copied unchanged from the form, and I make no claim about their truth against the code. That is the reviewer's job.
- Every check reached its assertion; the check script printed each result.

REPORT PATH: state/consults/gates/2026-12-16-bundle-words-the-page-to-open-is-viewer-index-html-build-worker-report-second-dispatch.md

No call was refused.
