THE LAST WORDS AND MAIN, at ef6477fe3fef08074ad5a9316667edc6f0e2cad2: the two pairs in yes; main in without a conflict yes; tests 108 of 108; lines 566 of 680, files 11 of 13.

COMMIT 1, words: e6c75ebcac8719ad2ee6f493be3e220401cfc21b. Both taken by script from in/narrow-read.md (logs/pairs.log, exit 0).
- MANUAL-WALKTHROUGH.md, row AT1, finding 1: OLD once before and absent after, NEW once after. numstat 1 and 1.
- The viewShown test, finding 3: the observed line directly under the C14 recorded line, indented 2. numstat 1 and 0.
Finding 2 not touched.

COMMIT 2, main taken in: ef6477fe3fef08074ad5a9316667edc6f0e2cad2. No conflict. Proofs from the index before the commit, and again on the commit (logs/prove-index.log and prove-head.log, exit 0):
- one file is shared, KNOWN-LIMITATIONS.md (branch 11 files, main 60);
- KNOWN-LIMITATIONS.md against main differs by the branch's own lines alone, numstat 1 and 1, the same lines and count as before the merge;
- the other 10 files of the branch have the bytes of commit 1;
- the other 59 files main changed have main's bytes;
- against main only the branch's 11 files differ.
The message names 555's closing records and pull requests 558 and 560. Git's log of the merge commits since 17d7f2abe shows pull request merges for 558 and 560 only, so 556, 557 and 559 are not named.

CHECKS at ef6477fe3, tree clean, each exit code in its log under D:/wt-data/cs2-0101/words80/logs
- npx tsc --noEmit 0.
- vitest on the four files 0: 4 files, 108 passed.
- verify-cites --files KNOWN-LIMITATIONS.md 0; MANUAL-WALKTHROUGH.md 0 (1 loose advisory, not gated).
- npm run verify:adr-index 0 (36 ADRs).
- git diff --numstat against ecb692a89: +555 -11, 11 files.
Floor first: above floor. No publish, app, hold, build or whole suite. Both messages carry a Claude-Session line, and git commit -s puts the sign-off after the Co-Authored-By line.

NOT ESTABLISHED
- Row AT1 as now worded was not tried in the app.
- The whole unit run at this head, and the checks on GitHub.
- Main's own changes were checked by bytes, not read.

REPORT PATH: state/consults/gates/2027-01-01-a-complete-sentence-does-not-outlive-a-camera-change-the-last-words-and-main-worker-report.md

No call was refused.

---

*Filed by the custodian as the worker gave it, unchanged.*
