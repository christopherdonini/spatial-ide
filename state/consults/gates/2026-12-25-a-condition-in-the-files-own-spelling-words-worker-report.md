OWN SPELLING, THE LAST WORDS: PUBLISHED 63b164b4e39fd1c9168d3ccc1a983c364317c53b; main c2c7bb365 taken in, conflicts 1; the piece's lines unchanged yes; the note, item 109, the bracket, the opening and row AM2 as fenced yes; literal main's yes; suites 1340 passed 0 failed (78 ignored); cites 0 (PASS line; rc lost in backgrounding), quotes 0, test-claims 0, verify-mutation 0; size 387 lines in 12 files; floors held yes

Commits (both on the branch, remote head equals local head, status empty):
- 5561d422cc3e31a093b2807ae2035ee46716547c: "chore: main taken in, c2c7bb365 (a-filter-by-the-files-own-spelling-is-refused-as-no-column-of-the-file)"
- 63b164b4e39fd1c9168d3ccc1a983c364317c53b: "docs: a condition in the file's own spelling: item 109, row AM2, the protocol's note and the README, in the words after both build gates (...)"

Step 1 (script w-01, w-02): the one conflict was frontends/shell/MANUAL-WALKTHROUGH.md. I resolved it as ordered: the piece's AM2 log line, then main's whole side with its empty lines. No other conflict. Comparisons printed:
- The piece's +/- lines, base to old head versus main to merged tree: same, 386 lines.
- Lines of the merged changed files in neither parent: 0.
- protocol/ and lockfiles diff against main: empty.
- `git diff --cached --check` against main: rc 0.
- No conflict marks in the 11 changed files. A tree-wide grep found marks only in an old main record, state/consults/2026-12-07-colour-by-refill-..., which I left alone.

Step 2 (script w-04, w-05): all fences were cut by script. Checks that held: ruling-57 sha 9517b497; item 2's fence 3294 bytes with sha c05a69f4; the item 109 paragraph before was 2994 bytes with sha 378b9703; the AM2 fence 885 bytes with sha 8e131b12; the ruling-13 note 554 bytes with sha 5d5326ad. Each Old stood once. The note's date is 2026-12-25, and it sits at the end of 7.5 after the 2026-11-05 note, with one empty line on each side.
- Departure 1: my first w-04 run failed twice. The first time, the README Old string was wrong (it began "its `other_geo_keys`", but the file says "the Open and admission row's `other_geo_keys`"), so I trimmed it to start at "accessor and its pinned test, at d40b943f3". Its KNOWN-LIMITATIONS write was reverted with git checkout and the script was rerun.
- Departure 2: the script's SKP-V0 step truncated the file. I restored the file with git checkout and redid only that step with w-05, so nothing was committed wrong.
- Printed answers: five changed files; the only changed line of name_in_file.rs is a `///` comment (0 non-comment lines); `git diff --check` rc 0.
- Words commit numstat: KNOWN-LIMITATIONS 1/1, engine/README.md 2/2, name_in_file.rs 1/1, MANUAL-WALKTHROUGH.md 5/5, SKP-V0.md 2/0.

Step 3: the hold waited behind another holder, then ran. Floor lines read "/c above floor" and "/d above floor" before and after, and the hold was released with the exit code kept.
- `cargo test --locked -p spatial-engine -p spatial-kernel -p spatial-skp --no-fail-fast`: rc 0.
- `cargo fmt --all -- --check`: rc 0, empty log.
- verify-quotes on the absolute path of engine/tests/name_in_file.rs: PASS, 0 checked, rc 0.
- verify-test-claims: PASS (1503 claims).
- verify-mutation `--base c2c7bb365c24b7bcc4848c37494d1816945efa73 --head HEAD`: PASS, all 5 new tests have a recorded mutation naming them, rc 0.
- verify-cites: PASS, with 329 loose advisories. The rc is not separately recorded because the call was moved to the background; the PASS line is the script's own.
- Logs are in D:/wt-data/ownspell-words-1224/w: l-07-test.log, l-07-fmt.log, l-07-rc.txt, l-08-cites.log, l-09-quotes.log, l-10-claims.log, l-11-mut.log, m-01-hold.txt.

Step 5 figures (c2c7bb365...HEAD):
- Whole range: 12 files changed, 366 insertions, 21 deletions, so 387 lines added plus removed.
- Words commit alone: 5 files, 11 insertions, 9 deletions, so 20 lines.
- Tests row: 309 across 5 files (304 added plus 5 removed over the files under tests/), the same as the 309 it stood at. Departure 3: the form's section 7 gives no counting command that I could find; I counted numstat of files under engine/tests and kernel/tests. The closing amendment should state its own command.

Off-scope I did not do: nothing. I opened no pull request.

REPORT PATH: state/consults/gates/2026-12-25-a-condition-in-the-files-own-spelling-words-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed whole as it arrived, (4379 bytes, sha256 c9b7c67d4fb8db7e34f3e8541bed2a15184ad4e7d0eee99847bf4f0a48727529). The custodian counted the files and lines again at the published head and found the worker's figures. The exit code of the cites check was not kept; its line of passing was, and the pull request's own checks run it again.
