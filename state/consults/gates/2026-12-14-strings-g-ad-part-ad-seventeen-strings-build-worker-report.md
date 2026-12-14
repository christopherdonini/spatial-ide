# G-AD, the Part AD strings: the build worker's report at 525fa076

*Filed by the custodian. The report of G-AD's build worker, at the build head 525fa076, draft PR 412. By the facts script its first call was at 2026-12-14T14:20:31.955Z and its last at 2026-12-14T14:57:24.973Z, on claude-sonnet-5-5 alone, its calls Bash 58, Read 4, Write 10, SubagentHandback 1; its calls 1 and 2 name the main checkout in their command, before the worktree was made by its report; its hand-back names it once in its text; the rest of the entries the facts script lists are by the shell's starting folder only. Received before 2026-12-14T14:58:22Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (10524 bytes, sha256 b33717665a6697affd0bf8fb7180cd376acbca024850b1c0a73e38c3762f4ac4). Nothing is changed.*

---

G-AD BUILD: PUBLISHED 525fa076fbcc25e18b0c53b1c45a5ac485150a9a; +45/-26 over 6 files (71 changed lines, ceiling 110); byte check exit 0; M-AD1 as predicted yes; M-AD2 as predicted yes; vitest exit 0; verify exit 0

Base: 3d57414bca60c8604c54478fc82e53f7a8e423c7 (origin/main). Form at D:/wt/gad has Amendments 1-4 as its last four sections (read whole). Branch cut/strings-g-ad-part-ad-seventeen-strings; no PR opened.

NUMSTAT (git diff --numstat base): MANUAL-WALKTHROUGH.md 3/3; e2e/admission-remediation.mjs 1/1; e2e/reopen.mjs 2/2; src/project/reopenNotices.test.ts 1/1; src/project/reopenNotices.ts 26/21; src/project/saveProject.ts 6/4 (all under frontends/shell/).

STEP 5 OUTPUT (w-08-checks.out): CHECKS OK. PASS on: only the six files; 71 changed lines <= 110; no untracked file; each of the 16 Olds gone from its file; header, R-ENG doc and S-8 doc Olds gone and their News present once; bullet Old gone; test and suite Olds gone; AH7/AH8 Olds gone from their rows; fourth New once; AF6, AG6, AI8 each still hold the shared expected text once; WORKSPACE_TEXT, RELINKED_FILE, W-TEXT doc comment and S12 doc comment lines equal the base's; no removed line is a builder or code; saveProject removed lines are only the two literals and the bullet's comment lines.

STEP 2 FILES (D:/wt-data/gad-1214/w/texts/, size, sha256; every one passed its source check, equal byte for byte; log w-02d-texts.out). Sources: source A for 1,2,4,5,6,7,9,10,12,18,20,21,23,25; string-15 message for 15; the ADV-2026-12-11-01 draft item 3, second indented paragraph, for S-8.
- s1 67 82df343f3225e50870141fb087831f38e159ec21d98823a54c4c1cd346171afb
- s2 115 dc286d13bbbdd7f1f69647dd6aa4194ee1d16ac071e7fbe1f28ebbb11d010396
- s4 30 be8d2ce8ff3e69fcdb0e86e9e3e6b33b3d6aa355291e78c63e380ad4a435ab01 (one space + New)
- s5 53 a40b9492a5258e9f9f7613a2beff82cf8a766b153957d1b40330878002040661 (one space + New)
- s6 135 ef96d0d5c94d074be7abe89d36d206553abd7bd9167efaeb8f91d4eb5addd6ca
- s7 116 321a9b0512464f8e9ceb9eb06d7c27ed59e4cfdc1a9402d85c3f4e502d7ac697
- s9 174 0f2aaa92d31b4dbac86427fc2a2b64ab03a921530004f5c6c6217a361ab36ac9
- s10 116 fc7a1cdca54b636602df369dd796899c33a99909a239d28936fe85403db4d455
- s12 140 efcb1d253c042d4cb5471bc84e45c150e61deedc54b200bd66ef435c5ae9339b
- s15 134 bbc71846357fba6ebf4b1d7663a01afd867e07671435c1a660990f1e0ef7f09e
- sS-8 159 c92177ff564dd4fbd4affab7001e6cb2386d441489ec2118f834ad10c7a4c64b
- s18 145 21232b9927f97d7f880e7d57b8351855a648e5deab966b02f838ed1e8f059410
- s20 196 098c65846c9b44f09127d55846bdfc5330eb746e8cba854753ff420cdc8fde30
- s21 145 5525cf95ff96fdc31be416145ca3622bad836f1f414c46148769e29fc0305265
- s23 133 d0bc0659aee648b19f8ef411ec533df50d7246ee2b3fe7eed5a112038aaff1f6
- s25 39 ff2eb35161feef75f3ff6c0a63a9ebba7eded5ea80f7a1085ae2176b977b2cf8
- hdr_new 1293 af2b71e9c9b96ae530d7272ed87c4d71eedf76958574f0b3b497c9af48471df7 (form §2.2 plus Amendment 1's two spans)
- doc_reng_new 549 4bbbfbd4234c4f33b6634c1e35fdcd6bbd48dd8197797f78667c50470129f0b5
- doc_s8_new 461 4ff770757988e39739ebd969a449f62060bca61bc41b68a555c6a6a6e6c20c80
- bullet_new 542 25cb1023f386433e0a69f366bd51acfa4d07c4a7386398b98abde118063fc666 (plus Amendment 3 item 1)
- wt_ah7_step_new 727 b3ed3cb29066e67d22ffc7f5862b35a1d4bf4dc7fa28e1846ec931d2c4622d9d
- wt_ah8_new 170 9302e50ae55572b10624ed957ae67fa98f0f9ebc8d8d20cb108673994d9d8987
- wt_fourth_new 217 da70a4bc77f864e1721aae0140d6465738448ccdaa8174ef8702094d7ae8733f
- wt_ah7_exp_new 254 3b7b387ef9df8924f6531d09aa0d82eb0cd1bf7159c8f2b412cb5c8b89787d82
Also written: the Old of each (o<k>, hdr_old, doc_*_old, bullet_old, wt_*_old, test_old, reopen_old, adm_old), taken from the form. Extra check: the fourth span's New occurs once in the ADV-2026-12-14-05 directive. No U+2019 was typed; 7 and 9 carry it by script. W-TEXT's New and doc New were not extracted.

BYTE CHECK (w-07b-bytecheck.out, exit 0, base passed as argument): 16/16 PASS for step 1 (each constant read by the one-line shape, JSON-parsed, equal to its New read afresh from the filed source; 4 and 5 with one joining space). Step 2: admission-remediation ENGINE_REFUSAL_NOTICE == New 15; one assertion with message "an empty list is not named", literal "how the data was opened" once in New 5 and in neither New 2 nor New 4; reopen.mjs literal 1 == New 4 with {observed}=mtime; literal 2 once in New 5, in neither New 2 nor New 4. Step 3: noticeText's regex matches OPEN_ELSEWHERE_OWN_NOTICE and parses to New 1. Step 4: New 15 in AH7 and in AH8, New S-8 in AH7, each quoted and equal to its source. W-TEXT's line and RELINKED_FILE's line equal the base's. Final line: BYTE CHECK OK.
Note: my first byte-check script (w-07, log w-07-bytecheck.out) had a bug of my own: it picked the wrong paragraph of the draft for S-8 and failed once. I fixed the script (w-07b) and re-ran it. The code was not touched in between.

HUNKS: from git diff base HEAD -U0 (run after the push); the full diff is in D:/wt-data/gad-1214/w/w-13-diff.txt, truncated at 2000 chars per line there. Summary by place:
- reopenNotices.ts: header lines 5-9 replaced by the 10-line New (Amendment 1 spans applied); literals 1,2,4,5,6,7,9,10,12,15,S-8,18,20,21; R-ENG and S-8 doc comments.
- saveProject.ts: the bullet; literals 23 and 25.
- reopenNotices.test.ts: .not.toContain("admission") became .not.toContain("how the data was opened").
- reopen.mjs: "In the file: mtime." became "File differences: mtime."; "In its admission" became "Differences in how the data was opened".
- admission-remediation.mjs: ENGINE_REFUSAL_NOTICE = New 15.
- MANUAL-WALKTHROUGH.md: Part AH lead paragraph second sentence (fourth span); AH7 step and expected spans; AH8 span.
The literal lines are exactly as the byte check reads them, for example:
-export const ENGINE_REFUSAL_NOTICE = "The project was not opened in this window. The open was tried with the claims the project file recorded for the data, if any. None was typed here.";
+export const ENGINE_REFUSAL_NOTICE = "The project was not opened in this window. Any statements about the data came from the project file. None were entered in this window.";
-const FILE_PART = " In the file: {observed}.";
+const FILE_PART = " File differences: {observed}.";
-export const FOLDER_HOLDS_PROJECT_NOTICE = "The folder already holds a project.";
+export const FOLDER_HOLDS_PROJECT_NOTICE = "This folder already contains a project.";
Everything outside the six files is unchanged.

MUTATION RUNS (head 525fa076fbcc25e18b0c53b1c45a5ac485150a9a, hold m-06; script w-12-mutations.mjs, log w-12-mutations.log, which runs both, applies each, records sha256 and restores):
- M-AD1 (partsOf line 59, `> 0 ?` to `>= 0 ?`): vitest exit 1, log w-12-m-ad1.log. Failing test: "the reopen's notices (Amendment 54 T-6) > the changed-file notice names each component". Assertion, verbatim: `AssertionError: an empty list is not named: expected 'The project opened with the current d…' not to contain 'how the data was opened'`. Tests: 1 failed | 3 passed (4).
- M-AD2 (M-AD1 plus the literal put back to "admission"): vitest exit 0, log w-12-m-ad2.log, 4 passed (4).
- sha256 before and after identical. reopenNotices.ts d69fd56f827bd1bfc42369bd1e8c30efee23c34658a667683642ed442f7d876b; reopenNotices.test.ts f34399f7e6ab6dead858e74218ef384bdd893bfb99e645db96672987bbf0dca4. Porcelain empty after.
Nothing was committed for the mutations.

OTHER HEAVY RUNS (all in shared holds, PREFIX applied, logs in D:/wt-data/gad-1214/w/):
- renderer/bundle-viewer `npm ci`: exit 0, w-01-npmci-bv.log.
- frontends/shell `npm ci`: exit 0, w-03-npmci-shell.log.
- frontends/shell `npm run build`: exit 0, w-05-build.log. Porcelain empty after the three.
- `npx vitest run src/project/reopenNotices.test.ts src/project/saveProject.test.ts`: exit 0, w-09-vitest.log, 2 files, 11 tests passed.
- `npm run verify`: exit 0, w-10-verify.log. Vitest part: Test Files 141 passed (141), Tests 1762 passed (1762). The log's last node:test block shows tests 23, pass 23, fail 0.
- No test outside §7's files failed (invalidator 6 not met).

STATE: porcelain empty after the commit and the push. `git ls-remote origin refs/heads/cut/strings-g-ad-part-ad-seventeen-strings` returns 525fa076fbcc25e18b0c53b1c45a5ac485150a9a. Commit is signed off (-s) and carries the Co-Authored-By trailer. df (MB free, D: / C:): start 230996 / 43354; after step 1 231019 / 43351; at end 230988 / 44037. Both above the floors.

FILES READ: the form (whole, Amendments 1 to 4 included); source A; the string-15 message; the ADV-2026-12-11-01 draft; the ADV-2026-12-14-05 directive (only to check the fourth New occurs once, by script); the six product files by script and by grep; the `noticeText` function in reopen.mjs. The 2026-12-06 ADV-2026-12-06-14 draft was checked to exist and not read. Nothing in C:/dev/spatial-ide was read, written or run after the worktree was made.

PATHS NEEDED AND NOT GIVEN: none.

DEPARTURES FROM THE BRIEF OR THE FORM:
- "The approved draft for S-8" in step 2 was read as the 2026-12-11 ADV-2026-12-11-01 draft, the file the form names for S-8. It is the one that holds item 3.
- Step 2 wrote the Olds of §0.1 into files too, so the change script could check each Old line against the form; the brief did not ask for that.
- The commit message body has a short paraphrase paragraph and the Co-Authored-By trailer. `git commit -s` added Signed-off-by from the repo's git config; I typed none.
- The AH7 spans and the AH8 span were changed within their own rows only ("| AH7 |", "| AH8 |"); the fourth span in the whole file, where it stands once.
- No cargo run; no app or e2e run; no §2.6 README amendment was needed.

Cross-module seam: the e2e literals read the shell's own constants, and `noticeText` is the real reader (checked in the byte check, step 3). No new `pub` item, option or code path. Pre-gate self-check, the four classes: (1) no cross-module code was written; (2) each completion claim above names its log and exit code; (3) every user-facing text is a literal of the form's New, shown by the behaviour of the unchanged builders; the e2e suites were not run, as the brief said, so nothing is claimed about the running app; (4) M-AD1 reaches the assertion "an empty list is not named", not only the setup. Model I observe myself running as: Sonnet 5.5 (claude-sonnet-5-5), per the environment note; no override; no context handoff received or produced.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-ad-part-ad-seventeen-strings-build-worker-report.md

No call was refused.
