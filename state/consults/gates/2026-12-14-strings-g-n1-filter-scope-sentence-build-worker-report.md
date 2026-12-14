# G-N1, the filter-scope sentence: the build worker's report

*Filed by the custodian. The report of G-N1's build worker, which built and published the branch cut/strings-g-n1-filter-scope-sentence at fee4d2f9. By the facts script its first call was at 2026-12-14T12:53:47.861Z and its last at 2026-12-14T13:47:09.205Z, on claude-sonnet-5-5 alone, its calls Bash 68, Read 2, Write 6, SubagentHandback 1; of the calls the facts script lists as in the main checkout, 34 are by the shell's starting folder only and the rest are its calls 1 and 2, the fetch and the worktree add the brief allowed. Received before 2026-12-14T13:47:40Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (7527 bytes, sha256 07a1c9cfe65498c61cf69c7ad82273a402fa567a9cb57f15a2170a14a6b75db1). Nothing is changed.*

---

G-N1 BUILD: PUBLISHED fee4d2f965f60de6d0af23ed742aba251125a125; tests commit b59884d1404a616ce9f1314adaf0a40711cc0b33; +23/-21 over 6 files (44 changed lines; §7 ceiling 100); red first yes; M-N1 as predicted yes; verify exit 0; cargo test exit 0

Model: Sonnet 5.5, from the harness note; I opened no file to confirm it. No override. No context handoff.

Base: e5d7d14ffd7486611bd74b093fd6db3ee87993b6. Branch cut/strings-g-n1-filter-scope-sentence at D:/wt/gn1. The e2e README is not in the piece, so 6 of §7's 7 files changed.

Numstat against the base (working tree, before the feature commit):
- KNOWN-LIMITATIONS.md 2/2
- docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md 6/0
- frontends/shell/MANUAL-WALKTHROUGH.md 2/2
- frontends/shell/src-tauri/src/publish.rs 6/9
- frontends/shell/src/publish/PublishPanel.test.ts 5/0
- frontends/shell/src/publish/types.ts 4/6

Step 5 (w-11-checks.out): every line PASS and the last line is CHECKS-OK, exit 0.
- Files: only the six allowed.
- Size: 44 changed lines, at most 100.
- Literals: both literals byte-identical, equal to N1, no [P6 mark.
- Doc comments: both applied, no Old left.
- Item 8: body and its comment sentence at the end of the comment.
- Walkthrough: G8 and G16 New applied, their Old gone.
- ADR-024: block at the end, zero deletions, every byte above it untouched.
- Unchanged: e2e/export-view.mjs, e2e/README.md and e2e/publish.mjs.
- Untouched in the diff: WHOLE_FILE_FILTER_SENTENCE lines and M8.

Texts (script w-03-texts.mjs, files in D:/wt-data/gn1-1214/w/texts/). Size in bytes, sha256, source check:
- n1: 92, 17aedb15e3d47b31839ec7601855b7cfb1f3ab1c7f482b27e91fe15ecc7f59b9. Equals the first fence of item 2 of the approved draft. OK.
- publish-doc: 452, f08e8ee61f01b4e17bc90d47a2df9f4f5fba4329137d3aa4c6eb96b0b6bb4cca. Found in the refreshed draft after indent strip (extra check, true).
- types-doc: 296, 3b966e9787cb49fd6f816fab9f1a16bf46e15d24f49fe43219c167a65571c49d. The form's own words; no filed source. Not found in the draft, as the form says.
- item8: 1024, cd8edb3e12060cada7d148e951a04a0db4b50a6e7ef1b50a61a223cd0b1aa98c. Composed text. It contains N1 and the rows sentence. Checked only for those two.
- item8-rows: 219, 71d1f4ac6476fe9aa81db253f41b2fbfba6e3936f38557997b46c7b68b29cdfe. Equals ADV-2026-12-14-01 item 2, second fence. OK.
- item8-comment: 359, b1c39e58afc6dceb83c15e96ae648cd687f667d8133653f9b5957eea9447ef0b. Amendment 1's fence; equals ADV-2026-12-14-04 item 4. OK.
- g8: 178, ee5706ffdbe5e9ae715d894b288b1503ff54b17bc014694e3d5a8637cd16d4ad. Equals ADV-2026-12-14-01 item 4, first fence; contains N1. OK.
- g16: 110, 2c1f28c88f4a4efe37b00161a1d9f88b7d2881b682a322c726c841a9ba3bd5b2. Equals item 4, second fence. OK.
- adr: 815, 0367c6376646bdce5f6fd85406daa234ccafb6a7508eed6cd24e71a97800570c. Equals ADV-2026-12-14-04 item 1 fence. OK.

New test name (verbatim, for the PR body): FILTER_SCOPE_SENTENCE -- pinned against publish.rs's own copy > the panel's FILTER_SCOPE_SENTENCE is the human's block (ii) N1 sentence, without the word current and with no mark. It carries a RECORDED MUTATION comment with no commit id.

Hunks:
- The test hunk is 5 added lines in PublishPanel.test.ts, inside the pin describe, after the pin test's last expect.
- The other hunks are in `git diff e5d7d14f fee4d2f9`. My listing cut the long lines (item 8, its comment, the ADR note, G8, G16), so the full text is there. Short hunks as they stand:
  - publish.rs: doc comment is now the form's New. Literal is now `    "This export uses the map extent, not your filter. It can include features your filter hides.";`.
  - types.ts: first sentence of the doc replaced by the form's three lines. Literal is now `  "This export uses the map extent, not your filter. It can include features your filter hides.";`.
  - ADR-024: `## Appended note, 2026-12-14` block appended after a blank line at the end.
  - KNOWN-LIMITATIONS item 8: the Current view sentence now quotes N1, and the rows sentence is the advisor's. Its comment line gets `Revised 2026-12-14 by strings-g-n1-filter-scope-sentence: ...` appended before ` -->`.

Runs (all in shared holds, logs in D:/wt-data/gn1-1214/w/):
| run | exit | log | result |
|---|---|---|---|
| npm ci bundle-viewer | 0 | w-01-npmci-bv.log | |
| npm ci shell | 0 | w-02-npmci-shell.log | |
| npm run build shell | 0 | w-05-build-shell.log | |
| cargo test --no-run | 0 | w-07-cargo-norun.log | full build |
| Red first (vitest PublishPanel.test.ts) | 1 | w-08-red.log | 1 failed, 55 passed. The new test failed at an AssertionError on equality: expected '[P6 placeholder] this bundle format c…' to be 'This export uses the map extent, not …'; src/publish/PublishPanel.test.ts line 228. Nothing else failed. |
| Green (same command) | 0 | w-10-green.log | 56 of 56 tests, 1 file |
| npm run verify | 0 | w-12-verify.log | 141 files, 1763 tests |
| cargo test (shell crate) | 0 | w-13-cargo-test.log | 129 passed; sole_caller_scan 2 passed |
| M-N1 vitest | 1 | w-14a-mut-vitest.log | The new test failed alone, same assertion text, line 228. 1 failed, 55 passed. The pin test stayed green. |
| M-N1 cargo, current-view test | 0 | w-14b-mut-cargo-cur.log | 1 passed |
| M-N1 cargo, whole-dataset test | 0 | w-14c-mut-cargo-whole.log | 1 passed |

- M-N1 was applied at head fee4d2f965f60de6d0af23ed742aba251125a125. Mutation script: w-14-mutation.mjs, output w-14-mutation.out.
- Both files restored. The sha256 matched before and after:
  - publish.rs: df6c7db8859f7559d59fcf7820f11c82d48c69337c9fd7e32c64c4a36d5443fb
  - types.ts: 9134f6d0b7313a8484281650433920ba1775db4be36777c2d669df2917ed2f36
- The Whole dataset test (U12) and the panel test were not named among M-N1's "tests that stay green" runs, but they sit in the vitest file, which passed except the new test.

Date: `date -u` printed "Mon Dec 14 13:39:00 UTC 2026". `date -u +%F` gave 2026-12-14 (date.txt). It is in the item 8 comment sentence and in the ADR-024 note heading and note line.

After the publish: porcelain empty. ls-remote shows fee4d2f965f60de6d0af23ed742aba251125a125 refs/heads/cut/strings-g-n1-filter-scope-sentence. No pull request opened. df (MB free):
- before step 1: D 240444, C 43462
- after the cargo build and red run: D 232520, C 43402
- at the end: D 232113, C 43393

Self-check of the four classes:
- Cross-module: no seam was touched. The change is string literals, comments and docs. Both copies are held equal by the existing pin test, which passes.
- Completion claims: each points to a log above.
- User-facing text: the sentence is the human's, and I changed no behaviour.
- Tests reach their assertion: the red and M-N1 failures are at the equality assertion (line 228).

Files read: the form whole; the sources named in the texts section; KNOWN-LIMITATIONS.md item 8; the test file's pin describe; the logs. Paths I needed and was not given: none.

Departures from the brief or form:
- Step 1 `df -m D:` fails in this shell, so I used `df -m /d /c`.
- The form's "7 files" is 6 here because the e2e README stays out (§2.7).
- types-doc has no filed source; the form states its words.
- The brief's pre-hold `tail` and porcelain output was dropped by the harness on the calls that also started a background run. I re-read those facts in later calls: porcelain empty after the installs, build and cargo no-run.

Off-scope noticed, not done: nothing.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-n1-filter-scope-sentence-build-worker-report.md

No call was refused.
