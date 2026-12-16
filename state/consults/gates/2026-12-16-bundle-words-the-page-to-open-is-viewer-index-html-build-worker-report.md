BUNDLE WORDS: STOPPED: step 2 (checks), one FAIL. The form's check "New L once in kernel/src/bundle/mod.rs and Old L not at all" cannot hold. Old L (`//!   viewer/index.html, viewer/app.js`, 38 bytes) is a byte prefix of New L (`//!   viewer/index.html, viewer/app.js, viewer/NOTICE.txt`, 57 bytes), so Old L is still found once inside New L after the change. Nothing is committed or pushed.

The brief says any FAIL stops the work, and the form leaves open how to reread this check, so I did not choose. Please decide whether the check reads "Old L not at all as a whole line" or something else. The other mod.rs check passes: the file with New L put back to Old L equals BASE byte for byte.

Base: b40883626adc1e119a9ddbd25c300931f3b14251. The ancestor check for c70111baa exited 0.
Worktree: `git worktree add -b cut/bundle-words-the-page-to-open-is-viewer-index-html D:/wt/bundlewords <BASE>` made it. HEAD in the worktree prints BASE.

**State left:** branch cut/bundle-words-the-page-to-open-is-viewer-index-html at BASE, with the apply script's three changes uncommitted. `git status --porcelain` shows ` M KNOWN-LIMITATIONS.md`, ` M README.md`, ` M kernel/src/bundle/mod.rs`. `git diff --numstat` shows KNOWN-LIMITATIONS.md 5/4, README.md 2/2, mod.rs 1/1, which is 15 changed lines against the ceiling of 20.

**Apply log** (w-02-apply.log, rc=0). All six fences matched the form's byte sizes and sha256 values: New R 235 bytes, Old R 186, New K 148, C 319, Old L 38, New L 57.
- README, old span:
  - `  cannot record one. The bundle is a folder holding the data, a viewer page and a manifest; it opens`
  - `  in a browser, with your style, once the folder is served over HTTP, and the application does not`
  - `  serve it.`
- README, new span (lengths 100, 98, 60):
  - `  cannot record one. The bundle is a folder holding the data, a viewer page and a manifest; it opens`
  - `  in a browser, with your style, once the folder is served over HTTP, at `viewer/index.html` under`
  - `  the served address, and the application does not serve it.`
- Item 12 text, old span:
  - `    `renderer/bundle-viewer`. The installed application ships no server script and no command-line`
  - `    tool of any kind; reading the publish audit log (`publish-bundle --audit-show`) likewise needs a`
  - `    development checkout.`
- Item 12 text, new span (lengths 99, 96, 96, 84):
  - `    `renderer/bundle-viewer`. The page to open is `viewer/index.html` under the served address; the`
  - `    folder's own address holds no page, and that script answers `not found` there. The installed`
  - `    application ships no server script and no command-line tool of any kind; reading the publish`
  - `    audit log (`publish-bundle --audit-show`) likewise needs a development checkout.`
- Item 12 comment line: the old line is 4 spaces, `<!-- MANUAL-WALKTHROUGH.md M11 ...`. The new line is 580 characters, with C inserted before ` -->`.
- mod.rs: `//!   viewer/index.html, viewer/app.js` became `//!   viewer/index.html, viewer/app.js, viewer/NOTICE.txt` (57 characters).

**Checks log** (w-04-checks.log), last line `CHECKS: 13 PASS, 1 FAIL`. The only FAIL is "mod.rs: New L once, Old L none". Every other check passed: the README and item 12 put-back equalities, the clause C check, the 100-column checks and the "no other line changed" checks.
- **Comment line and the 100-column check:** I exempted item 12's comment line. It was already about 500 characters on main and cannot be wrapped. The form says "every changed line in item 12", so this is a reading choice on my part. Say if it should differ.
- **Changed span in KNOWN-LIMITATIONS.md:** BASE lines 151-154 became 151-155.

**Not run, because I stopped:** `git diff --check`, the full-diff save, the commit, verify-cites, verify-quotes, the push and the ls-remote. No hold was taken.

**Disk:** at the start D: had 191434 MB and C: 98852 MB free. At the end D: had 191319 MB and C: 98850 MB.

**Files read:** the form, README.md, KNOWN-LIMITATIONS.md and kernel/src/bundle/mod.rs in D:/wt/bundlewords. I also read excerpts of README.md and KNOWN-LIMITATIONS.md with sed and grep. My scripts and logs are in D:/wt-data/bundlewords-build-1216/w.
**Paths needed and not given:** none.
**Departures from the brief or the form:** none, apart from the stop itself and the comment-line reading above.

REPORT PATH: state/consults/gates/2026-12-16-bundle-words-the-page-to-open-is-viewer-index-html-build-worker-report.md

No call was refused.
