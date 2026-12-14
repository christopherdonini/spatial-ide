# G-N1's twin (strings-g-n1-twin-on-release-v0-2), the build worker's report: published 44bbdd5c

*Filed by the custodian. The report of the worker (Sonnet), the build of G-N1's twin under its form (`governance/forms/frontends/G-N1-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md`, Amendment 1); by the facts script its first call was at 2026-12-14T17:49:07.999Z and its last at 2026-12-14T18:40:35.708Z, on claude-sonnet-5-5 alone, its calls Bash 62, Read 2, Write 4, SubagentHandback 1; the 31 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the script lists 4 Bash commands that name the main checkout, at call numbers 1, 3, 5, 6 of the run; its brief named the main checkout for three commands only, the fetch, the check of release/v0.2 and the making of the worktree, and the script does not say which command each call ran. Received before 2026-12-14T18:41:12Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (8095 bytes, sha256 62e3cc98054b33fd47e47b6a61ae8fdb2731b7b5decc948026c814195af280c8). Nothing is changed. The draft pull request into release/v0.2 is #413, opened by the custodian at the head above. Both build gates read the commits and the logs it names.*

---

G-N1 TWIN BUILD: PUBLISHED 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c; tests commit 80df6cc47dc667da2014cf39fe7a1c35d5bb1d50; +16/-15 over 5 files (31 changed lines); red first yes; M-N1 as predicted yes; verify exit 0; cargo test exit 0; verify-cites exit 0

Base: 4c7f9dd553866f8291b9780634bd23f614168ed1 (origin/release/v0.2 after fetch; worktree D:/wt/twin-gn1).
Numstat (base against HEAD): KNOWN-LIMITATIONS.md 2/2; frontends/shell/MANUAL-WALKTHROUGH.md 1/1; frontends/shell/src-tauri/src/publish.rs 4/6; frontends/shell/src/publish/PublishPanel.test.ts 5/0; frontends/shell/src/publish/types.ts 4/6.
Step 5 (w-09-check.log), rc=0, ALL CHECKS OK. It checked:
- exactly the five files, 31 changed lines of at most 100;
- both literals found in place and byte-identical to N1, with no mark and no "current";
- both doc-comment News in place and no literal or doc Old left;
- item 8's two News in place and their Olds gone, the comment sentence in place before " -->", G8's New in place and its Old gone;
- no old N1 words in publish.rs, types.ts or the walkthrough;
- none of the section 2.5 files in the diff, no docs/ file in the diff, G16 and M8 untouched.

Step 2 texts, in D:/wt-data/twin-gn1-build-1214/w/texts. The script is w-02-texts.mjs, its log w-02-texts.log. Every source check passed:
- n1-new.txt 92 B 17aedb15e3d47b31839ec7601855b7cfb1f3ab1c7f482b27e91fe15ecc7f59b9; equals G-N1 §0.1's New.
- publish-rs-doc-new.txt 255 B df853f39bc441b5f1cd18e2a52660c8ff754e247afe3315ba102306edf9526da; first two lines equal G-N1 §2.2's.
- types-ts-doc-new.txt 296 B 97342a529c0d5b2c56c3d8a42f4c85f3923cc21eb50dea35174eb1ef0cc5fc0a; first two lines equal G-N1 §2.2's.
- item8-cv-old.txt 216 B 6a3d6aa3b49ecb9a7ef52085f25ab70790a79db0f912ebbb196e6bdb1d3d7801; equals ruling-14-10.
- item8-cv-new.txt 213 B b7de1c421f25ac60706c683eb1e88f41e55f1c46ba40b63590ff9af23f14b05d; equals ruling-14-10 and contains N1.
- item8-rows-old.txt 51 B c16e203d5fe13b033b475472646ae0dbb382c4036903ae2f8eb45ecbac374339; equals ruling-14-10.
- item8-rows-new.txt 218 B 03b14c52728f15e22e866d53d090e988af5f2a332533f76626e53949996f926b; equals ruling-14-10.
- item8-comment-sentence.txt 314 B a464ab0fdf518d71ec29b66d100c0c126627b8f743ab48ea509655f2b1616727; equals ruling-14-10.
- g8-new.txt 178 B ee5706ffdbe5e9ae715d894b288b1503ff54b17bc014694e3d5a8637cd16d4ad; equals ruling-14-01 and contains N1.
- g8-old.txt 184 B 12b516f596e0aebd20ef6baff31ab65e9c390750d6ebfdd910f9b7a14c4eb859; equals G-N1 §2.4's Old.
- publish-rs-lit-old.txt 210 B c35fab01bc…; types-ts-lit-old.txt 205 B 9a3dc9de7c…; publish-rs-doc-old.txt 362 B cd930c08ec…; types-ts-doc-old.txt 402 B a7718b2139…. All four are the form's Olds, used to find the Old exactly once.

New test name (verbatim, for the PR body): the panel's FILTER_SCOPE_SENTENCE is the human's block (ii) N1 sentence, without the word current and with no mark
Its RECORDED MUTATION comment has the one change of Amendment 1 item 4: "put back to the Old as on release/v0.2 before this piece".

Runs:
| run | exit | log | result |
|---|---|---|---|
| red first (test only, base source) | 1 | w-06-vitest-red.log | the test above fails at PublishPanel.test.ts:244:35, AssertionError: expected '[P6 placeholder] this bundle format c…' to be 'This export uses the map extent, not …' // Object.is equality; 1 failed, 45 passed (46) |
| green after the change | 0 | w-08-vitest-green.log | 1 file, 46 passed |
| M-N1 vitest (head 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c, both Olds restored) | 1 | w-14-mn1-vitest.log | the same test fails by name at line 244:35, same AssertionError; 1 failed, 45 passed, so the pin test stays green |
| M-N1 cargo the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active | 0 | w-15-mn1-cargo-a.log | ok, 1 passed |
| M-N1 cargo the_whole_dataset_scope_carries_no_filter_scope_sentence_with_or_without_a_filter | 0 | w-16-mn1-cargo-b.log | ok, 1 passed |

M-N1 ran as script w-13-mn1.mjs (log w-13-mn1.log, rc=0). sha256 before and after were identical.
- publish.rs: be13a545485ac5746ffd3acec1c58666a1eb2cd7532128bf9e9b02c43afdbe06
- types.ts: d6dd9a89c94fdcbb3825bf04d7fce0a0c330f20d6bf91522cf371a0b3f8cd179
- Nothing was committed for the mutation, and the porcelain is empty after it.

Other heavy runs, each exit 0:
- npm ci, bundle-viewer: w-01-npmci-bv.log.
- npm ci, shell: w-03-npmci-shell.log.
- npm run build, shell: w-04-build-shell.log.
- cargo test --no-run, full build: w-05-cargo-norun.log.
- npm run verify, shell: w-10-verify.log, 123 test files, 1571 tests passed.
- cargo test, shell crate: w-11-cargo-test.log, 82 tests passed across the binaries (a sum I took from the "test result" lines), 0 failed.
- verify-cites: w-12-verify-cites.log, rc=0, "verify:cites PASS ... (268 loose reference(s) advised above)". The advice lines are about files under state/drafts; none is in the five files.

Date written: 2026-12-14. `date -u +%F` printed 2026-12-14 on that day. The comment sentence reads "Revised 2026-12-14 by strings-g-n1-twin-on-release-v0-2: ...". The check script used the same UTC date from JS, because `date` inside execSync resolved to the Windows built-in.

Every changed hunk is in `git -C D:/wt/twin-gn1 diff 4c7f9dd553866f8291b9780634bd23f614168ed1 HEAD`. These are the full hunks, except that the KNOWN-LIMITATIONS and walkthrough lines run to thousands of characters and I cut them. Their changed spans are the texts of step 2.
- publish.rs: doc lines 1 to 3 replaced by "/// The filter-scope sentence: the human's own words, block (ii) N1 of the sitting of 2026-12-05", "/// without the word "current" (ADV-2026-12-06-14 item 2, approved by the human), with no P6 mark", "/// (OPEN-5 (a)). It reaches the approval payload only under". The kept tail starts at the former line 4's continuation. The literal is now the single line `    "This export uses the map extent, not your filter. It can include features your filter hides.";`, 99 columns.
- types.ts: the first four doc lines become three: " * The filter-scope sentence: the human's own words, block (ii) N1 of the sitting of 2026-12-05", " * without the word "current" (ADV-2026-12-06-14 item 2, approved by the human), with no P6 mark", " * (OPEN-5 (a)). Restated here for `PublishPanel.tsx`'s own echo, shown BEFORE any host round-trip only". The literal is `  "This export uses the map extent, not your filter. It can include features your filter hides.";` on one line.
- PublishPanel.test.ts: +5 lines (blank, comment, the three-line test) after the pin test.
- KNOWN-LIMITATIONS.md: item 8's Current view sentence and rows sentence replaced; the comment gains " Revised 2026-12-14 by strings-g-n1-twin-on-release-v0-2: ..." before " -->".
- MANUAL-WALKTHROUGH.md: G8's span replaced by the form's New.

State left:
- Porcelain is empty after the push.
- `git ls-remote origin refs/heads/cut/strings-g-n1-twin-on-release-v0-2` prints 44bbdd5cc67f17ac2295c6ad49e2b2ea482c182c.
- No pull request opened.
- df, MB free on D: / C: at each check: 240405 / 43815 before step 1; 232642 / 43802 after step 1; 232278 / 43798 after verify and cargo test; 232277 / 43810 at the end.
- The disk floors held throughout.

Files read:
- the form and the ref files named in the brief;
- the worktree's PublishPanel.test.ts, KNOWN-LIMITATIONS.md, publish.rs and types.ts;
- the logs in w;
- the worktree's package.json, by grep for "verify".

Paths needed and not given: none.

Departures from the brief or the form:
- I first applied the red test before the build finished. I reverted it with `git checkout` before the porcelain check of step 1 and applied it again in step 3.
- The brief names `git -C D:/wt/twin-gn1 diff <base>` only for the numstat. The step 5 script ran it with the five-file check.
- Both commits carry a Signed-off-by line added by `git commit -s` itself. I typed none, and no email appears in the messages or this report; git adds the sign-off line.
- Nothing else differs.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-n1-twin-on-release-v0-2-build-worker-report.md

No call was refused.
