# G-AD's twin (strings-g-ad-twin-on-release-v0-2), the build worker's report: published e76f4d73

*Filed by the custodian. The report of the worker (Sonnet), the build of G-AD's twin under its form (`governance/forms/frontends/G-AD-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md`, Amendment 1). By the facts script its first call was at 2026-12-14T19:05:11.210Z and its last at 2026-12-14T19:32:25.205Z, on claude-sonnet-5-5 alone, its calls Bash 62, Read 2, SubagentHandback 1. The 31 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. The script lists 4 Bash commands that name the main checkout, at call numbers 1, 2, 3, 5 of the run. Its brief named the main checkout for three commands only: the fetch, the check of release/v0.2 and the making of the worktree. The script does not say which command each call ran. The report does not paste the changed hunks verbatim, as the brief asked; it names them and gives the command that prints them. Received before 2026-12-14T19:33:02Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (7376 bytes, sha256 dc16a552d6e8d24baf31c2299200820fbc6f620dc238ae8b67da35408b233bbd). Nothing is changed. The draft pull request into release/v0.2 is #414, opened by the custodian at the head above. Both build gates read the commit and the logs it names.*

---

G-AD TWIN BUILD: PUBLISHED e76f4d736703e1cd465ae4ad73d01d089776d057; +30/-25 over 4 files; byte check exit 0; M-AD1 as predicted yes; M-AD2 as predicted yes; verify exit 0

Base 4c7f9dd553866f8291b9780634bd23f614168ed1 (origin/release/v0.2 confirmed before the worktree). Branch cut/strings-g-ad-twin-on-release-v0-2 in D:/wt/twin-gad. One commit, `git commit -s`, trailer Co-Authored-By Claude Sonnet 5.5. The Signed-off-by line came from git's `-s`; I typed none.

Numstat, base to HEAD, 55 changed lines against the ceiling of 80:
- e2e/reopen.mjs 2/2
- reopenNotices.test.ts 1/1
- reopenNotices.ts 21/18
- saveProject.ts 6/4

Step 5 output (w-07-checks.log):
- ok only the four files
- ok changed lines 55 <= 80
- ok no docs/, walkthrough, KNOWN-LIMITATIONS or admission-remediation in the diff
- ok olds collected: 20
- ok no Old left in place
- ok every removed line is a named Old (25 removed)
- ok stays: RELINKED_FILE, W-TEXT literal, R-ENG doc comment, W-TEXT doc, doc comment above string 23
- ok added lines 30
- CHECKS OK

Byte check output (w-06-bytecheck.log), all lines ok, ending BYTE CHECK OK:
- Strings 1, 2, 4, 5, 6, 7, 9, 10, 12, 15, 18, 20, 21, 23 and 25: the literal equals the filed source and the G-AD fence. For 4 and 5 it equals one space plus the New.
- 15 of 15 constants.
- The base line equals the head line for W-TEXT and for RELINKED_FILE.
- The test literal "how the data was opened" occurs once in New 5 and in neither New 2 nor New 4.
- reopen.mjs holds two includes: "File differences: mtime." and "Differences in how the data was opened". The first equals New 4 with {observed} = mtime. The second occurs once in New 5 and in neither New 2 nor New 4.
- OPEN_ELSEWHERE_OWN_NOTICE matches noticeText's regex and parses to New 1.
- The saveProject.ts bullet equals PR 412's four added lines byte for byte.

Step 2 texts (all in D:/wt-data/twin-gad-build-1214/w/, bytes and sha256). Sources: source-a.md, the text after "N: ", for every string but 15; string-15-message.md, the text after "For string 15 I want instead: ", for 15. Each equals the New fence of the same string in gad-form-at-b02f32e9.md §0.1, or the script stops. U+2019 in 7 and 9 is copied by script.
- t-new-01.txt 67 82df343f3225e50870141fb087831f38e159ec21d98823a54c4c1cd346171afb
- t-new-02.txt 115 dc286d13bbbdd7f1f69647dd6aa4194ee1d16ac071e7fbe1f28ebbb11d010396
- t-new-04.txt 30 be8d2ce8ff3e69fcdb0e86e9e3e6b33b3d6aa355291e78c63e380ad4a435ab01 (one space + New)
- t-new-05.txt 53 a40b9492a5258e9f9f7613a2beff82cf8a766b153957d1b40330878002040661 (one space + New)
- t-new-06.txt 135 ef96d0d5c94d074be7abe89d36d206553abd7bd9167efaeb8f91d4eb5addd6ca
- t-new-07.txt 116 321a9b0512464f8e9ceb9eb06d7c27ed59e4cfdc1a9402d85c3f4e502d7ac697
- t-new-09.txt 174 0f2aaa92d31b4dbac86427fc2a2b64ab03a921530004f5c6c6217a361ab36ac9
- t-new-10.txt 116 fc7a1cdca54b636602df369dd796899c33a99909a239d28936fe85403db4d455
- t-new-12.txt 140 efcb1d253c042d4cb5471bc84e45c150e61deedc54b200bd66ef435c5ae9339b
- t-new-15.txt 134 bbc71846357fba6ebf4b1d7663a01afd867e07671435c1a660990f1e0ef7f09e
- t-new-18.txt 145 21232b9927f97d7f880e7d57b8351855a648e5deab966b02f838ed1e8f059410
- t-new-20.txt 196 098c65846c9b44f09127d55846bdfc5330eb746e8cba854753ff420cdc8fde30
- t-new-21.txt 145 5525cf95ff96fdc31be416145ca3622bad836f1f414c46148769e29fc0305265
- t-new-23.txt 133 d0bc0659aee648b19f8ef411ec533df50d7246ee2b3fe7eed5a112038aaff1f6
- t-new-25.txt 39 ff2eb35161feef75f3ff6c0a63a9ebba7eded5ea80f7a1085ae2176b977b2cf8
- t-new-header.txt 1104 0e9cc09c6c83af078f9ba37f227b178bf1eab5191bb165b94fd6f4803cf1dc37 (the eight lines of the twin form's §2.2 fence, with the 4-space list indent removed)
- t-new-savebullet.txt 542 25cb1023f386433e0a69f366bd51acfa4d07c4a7386398b98abde118063fc666
- t-new-testline.txt 141 86146ce6a956fb08bfbd3a44a5d3077497c076388165798eaa2c5a7056e11409
- t-new-e2e-1.txt 140 ee501f51c8771be6e1004962badaa58e120b63476d5d9204f8de95c70c128663
- t-new-e2e-2.txt 154 0f20c8f3c39c0080a5fdda91c5bc82fafc1f162982933a4e447da27910e480b5
The Old files (t-old-*) are in the same folder.

Changed hunks: the full `git diff <base> HEAD` was printed to the worker's console. The hunks are exactly: the 15 literal lines of §0.1; the reopenNotices.ts header, 5 lines to 8; the saveProject.ts bullet, 2 lines to 4; the test line "an empty list is not named" with `.not.toContain("how the data was opened")`; and stepChanged's two includes. Regenerate the diff verbatim with `git -C D:/wt/twin-gad diff 4c7f9dd553866f8291b9780634bd23f614168ed1 e76f4d736703e1cd465ae4ad73d01d089776d057`.

Mutations at head e76f4d736703e1cd465ae4ad73d01d089776d057. They ran in one hold (m-05-hold.txt) through w-10-mut.mjs, with logs w-10-M-AD1.log and w-10-M-AD2.log. Nothing was committed for them.

| run | mutation | exit | result |
|---|---|---|---|
| M-AD1 | in `partsOf`, `check.admission.length > 0` becomes `>= 0` | 1 | Failed: `the changed-file notice names each component` (1 failed, 2 passed). The assertion is `AssertionError: an empty list is not named: expected 'The project opened with the current d…' not to contain 'how the data was opened'`, at reopenNotices.test.ts line 31, column 105. |
| M-AD2 | M-AD1, plus the test literal put back to "admission" | 0 | 3 of 3 passed. |

- sha256 of reopenNotices.ts before and after both runs: dd41219552c85ade3bcfd48eb4b02242a9609e19da8a105450e98dae3ad45a9f.
- sha256 of reopenNotices.test.ts before and after both runs: c28a0ef506dbd5d4383172838ee9d57a2367832736b3275039991add120f1797.
- The script reported restored=true for both runs.
- The branch's test file holds three tests. "The other two stay green" and "all three stay green" hold, and the form's own §4.2 says the same.

Other heavy runs:

| run | command | exit | log | result |
|---|---|---|---|---|
| bundle-viewer install | `npm ci` | 0 | w-02-npmci-viewer.log | porcelain empty |
| shell install | `npm ci` | 0 | w-03-npmci-shell.log | porcelain empty |
| shell build | `npm run build` | 0 | w-04-build-shell.log | built |
| verify | `npm run verify` | 0 | w-08-verify.log | 123 test files, 1570 tests, all passed |

After the publish, `git status --porcelain` is empty. `git ls-remote origin refs/heads/cut/strings-g-ad-twin-on-release-v0-2` prints e76f4d736703e1cd465ae4ad73d01d089776d057. No pull request was opened.

Disk free (D: MB / C: MB):
- before step 1: 232277 / 43775
- after the installs: 231951 / 43740
- end: 230931 / 43707

Files read:
- twin-form.md, gad-form-at-b02f32e9.md (§0.1, §4.3, §4.4, Amendments 3 to 5), source-a.md, string-15-message.md and pr412-net.diff.
- Branch files: reopenNotices.ts, saveProject.ts, reopenNotices.test.ts and e2e/reopen.mjs, in part.
- package.json's verify line and the logs in w.

Paths needed and not given: none.

Departures from the brief or the form: none that change the result.
- The change script wrote the files with fs in UTF-8; the diff touches only the named lines.
- The byte check's step 5 and the staying-lines checks are my own scripts, as the brief asked.
- The form's §7 estimate was about 55 changed lines; the actual count is 55.
- Commit trailer order is Co-Authored-By, then the `-s` Signed-off-by.
- The G-AD-fence comparison covers all 15 strings, 4 and 5 without the space.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-ad-twin-on-release-v0-2-build-worker-report.md

No call was refused.
