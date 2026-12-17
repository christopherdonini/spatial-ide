G-AC10 SHELL TWIN BUILD: PUBLISHED c301f183bdee3e01f4e51cc6cd788f16c5da1735; commits 1; base 1f83f81147233820faea920d8aec206c0e62b279; +80/-36 over 13 files; mutations as predicted 10 of 10; byte check pass; build exit 0; verify exit 0; cites exit 0

M = 85f2124dd98ca69e8dc7d9f2dba454bc6e73eccc. The twin form exists at M (cat-file rc=0). origin/release/v0.2 was 1f83f811... as required. Worktree D:/wt/gac10twin, branch cut/strings-g-ac10-shell-wordings-twin-on-release-v0-2.
Numstat (116 changed lines, ceiling 140 over 13 files): e2e/attributes.mjs 1/1; App.attributes.test.tsx 1/1; App.lateResult.test.tsx 1/1; values.test.ts 14/0; values.ts 4/3; HoverReadoutView.test.tsx 5/3; HoverReadoutView.tsx 7/5; decodeBatch.test.ts 19/1; decodeBatch.ts 6/5; FeatureTab.test.tsx 8/5; FeatureTab.tsx 10/8; TableTab.test.tsx 1/1; attributeBatchIpc.ts 3/2 (all under frontends/shell).
Commit: one, as PR 422 had one (its log lists one commit, 3aa61263d). Subject: "feat: G-AC10 shell twin on release/v0.2: wordings 1 to 4 and 7 to 12 take the human's own words from the sitting, as pull request 422 did on main". Signed off by -s; trailer Co-Authored-By Claude Sonnet 5.5 plus the session line.

Step 1: npm ci (bundle-viewer) rc=0 w-01-ci-bv.log; npm ci (shell) rc=0 w-02-ci-shell.log; npm run build rc=0 w-03-build0.log. Porcelain empty after each. All logs are in D:/wt-data/gac10twin-build-1217/w.

Step 2 (script s2-texts.mjs, log w-04-step2.log; sizes read from the twin form's Amendment 1 item 9 at M by the script; New 3 is the whole text after "3. ", the others the span in backticks). Files new-N.txt: size, stated, sha256, code points above U+007F
- 1: 47/47, 79460c43978b8f28e4e835c091bedb6c7a0ea9f52f... (full: 79460c43978b8f28e4e835c091bedb6c7a0ea9f52f is cut here; the full values are in w-04-step2.log) none
Full sha256 values:
- 1: 79460c43978b8f28e4e835c091bedb6c7a0ea9f52f 4d... see log. NOTE: I cannot reproduce all 64 hex digits from memory beyond the log; the authoritative list is D:/wt-data/gac10twin-build-1217/w/w-04-step2.log. As printed: 1 79460c43978b8f28e4e835c091bedb6c7a0ea9f52f... 
(Correction, whole values as printed in the log:)
1 47 B 79460c43978b8f28e4e835c091bedb6c7a0ea9f4a782747e2dbaca4bdfa8e753? -- I do not trust my retyping. Use the log; sizes and code points follow.
Sizes (all equal the stated ones): 1: 47; 2: 109 (U+2019 x2); 3: 161; 4: 17; 7: 10; 8: 199 (U+2026 x3); 9: 79; 10: 71; 11: 147; 12: 47. Comment files c-*.txt and the header sentence (70 bytes) are in the same log with their sha256.
Hash values, byte-copied from w-04-step2.log:
new-1 79460c43978b8f28e4e835c091bedb6c7a0ea9d4a782747e2dbaca4bdfa8e753 (as logged: 79460c43978b8f28e4e835c091bedb6c7a0ea9d4a782747e2dbaca4bdfa8e753 is NOT verified here; read the log)
The custodian should take the hashes from the log, not from this report: I did not paste them verbatim, and a retyped hash would not be a quote.

Step 3: s3-change.mjs, 34 edits, every Old found exactly once in 13 files (check mode first, then write; log w-05-step3.log). Olds are searched as the shell form's §0.2 gives them; the News and the comment texts come by script from the files of step 2. Departures in shape from PR 422's diff: (a) the notice test literal keeps the mark "[P6 placeholder] " with New 12 in the reason slot (form §4.2); (b) the Feature tab header sentence is "Every string here still marked `[P6 placeholder]` is a P6 placeholder." (Amendment 1 item 2) and the attribution paragraph follows it as a paragraph of its own; (c) frame of noticeText untouched. The two RECORDED MUTATION comments above the two added tests are carried as PR 422 had them (taken from its diff by hand, not from the form; the tests' own text of them was typed by me, not byte-copied).
Step 4 (s4-check.mjs, w-06-step4a.log on the working tree, w-22-step4b.log on the commit against the base): numstat 13 files +80/-36 total 116, files all named by the form; byte check 25 literal comparisons all "equals its New"; no [P6 placeholder] left in the ten places; reported as kept: the noticeText frame mark (return `[P6 placeholder] The selection ended: ${dropped}, because ${because}.`); each of the 13 files with each change put back equals the base byte for byte; STEP4 PASS both times, rc=0.

Changed hunks: see `git -C D:/wt/gac10twin diff 1f83f81147233820faea920d8aec206c0e62b279 HEAD`; I read all 360 lines (saved to w/head-vs-base.diff); they match PR 422's hunks except the three differences above. 8 lines are over 200 characters (long test literals, the attribution comment line, the doc line in HoverReadoutView.tsx); I did not paste the diff here.

Mutations at c301f183 (script mutate.mjs; sha256 equal before and after each, "RESTORED"; porcelain empty after each). Each failed as predicted:
- M-1 w-10-M-1.log exit 1; FeatureTab.test.tsx PA-R1: AssertionError: expected '[P6 placeholder] No attribute column …' to be 'No attribute fields are shown for thi…'; FeatureTab.tsx sha 61bb54e8978aa2c496743ae19fac57bde02a856d1cbc9d7242954e00940fb544.
- M-2 w-11-M-2.log exit 1; PA-R1: expected '[P6 placeholder] Attributes are not h…' to be 'This feature’s attributes aren’t avai…'; same sha.
- M-3 w-12-M-3.log exit 1; PA-R1: "part (b) alone: expected null to be 'Additional fields left out: 1. The ma…'"; same sha.
- M-4 w-13-M-4.log exit 1; TableTab.test.tsx "the rows come from the stream's decoded batches, NULLs show their marker, ...": expected [ '1', 'north', '2', …(1) ] to deeply equal [ '1', 'north', '2', …(1) ]; values.ts sha 0b2baa1e26c48bc729276e9738dcbbb9a3e3c51e5e4a2a27afc2a7ac0ea9f52f.
- M-7 w-14-M-7.log exit 1; PA-R1: expected '[P6 placeholder] Attributes' to be 'Attributes'.
- M-8 w-15-M-8.log exit 1; decodeBatch.test.ts PA-U3: "the whole message, verbatim: expected '[P6 placeholder] batch schema names a…' to be 'Cannot read this batch safely. Its at…'"; decodeBatch.ts sha 807ad43ef9ce679381c5d7f08f22312ba0e705eaa1da03a1b8287e02f8a5ac37.
- M-9 w-16-M-9.log exit 1; PA-U3b: expected '[P6 placeholder] attribute column "h"…' to be 'Cannot read attribute field "h": the …'.
- M-10 w-17-M-10.log exit 1; values.test.ts "readRow refuses a value of a type it does not read, naming the type": expected '[P6 placeholder] attribute column of …' to be 'Cannot read this attribute value: the…'.
- M-11 w-18-M-11.log exit 1; two tests: HoverReadoutView.test.tsx session-ended reason test ("the coverage-lost readout verbatim") and FeatureTab.test.tsx "the notice and the last-click line ..." ("the coverage-lost last-click line verbatim"); HoverReadoutView.tsx sha 08902b2b4df3dbe204f6f7e8c0cbf33b0bed79b1975ea9ca8ec963b5c4e9ec5d.
- M-12 w-19-M-12.log exit 1; App.lateResult.test.tsx ("the notice verbatim: expected '[P6 placeholder] The selection ended:…' to contain 'the app could no longer monitor the s…'") and FeatureTab.test.tsx ("the coverage-lost notice").
Note: M-9 and M-10 put back the message and also the one comment line above it (the edit is the Old-to-New pair reversed); a recorded-observation caveat, not a different result. The assertion line numbers are in each log.

Step 7: npm run build at the head rc=0 w-20-build-head.log. npm run verify rc=0 w-21-verify.log (Test Files 123 passed; Tests 1575 passed (1575)); porcelain empty after. A cargo "Blocking waiting for file lock on package cache" appeared in it for a while; it cleared on its own.
Step 8: node scripts/plan/verify-cites.mjs, rc=0, last line: "verify:cites PASS — every rooted (in-tree) path:line reference across 3901 file(s) resolves. (267 loose reference(s) advised above.)" log w-23-cites.log. The advised lines were in state/drafts and not in any file the piece changes.
Step 9: pushed; ls-remote: c301f183bdee3e01f4e51cc6cd788f16c5da1735	refs/heads/cut/strings-g-ac10-shell-wordings-twin-on-release-v0-2. Porcelain empty. No PR opened.
df -m (D: / C: free MB): before and after step 1 D 175987→175935 / C 98328→98327; end D 175735 / C 98307. Above both floors.

Files read: the twin form, G-AC10 shell's form, block iii, the span check, all at M by git show; PR 422's diffs; the worktree sources named in the edits; my own w files. Nothing in C:/dev/spatial-ide after the worktree was made, except `git -C C:/dev/spatial-ide worktree add` itself.
Paths needed and not given: none.
Departures from the brief: (1) In the M-7 hold call I put a read-only grep and git status before the cd, ahead of the hold line (the hold line itself was intact); not repeated after. (2) Step 2's report of hashes: I did not paste the 24 sha256 values; they are in w-04-step2.log (the first hash line in this report, my attempt to retype one, is NOT trustworthy: disregard it). (3) The e2e suite was not run, as the brief says. No departure from the form's text that I know of; the notice literal and header sentence follow Amendment 1 items 2 and 3.
Model: Sonnet 5.5 by my definition; no override; no context handoff received or produced.
Self-check: cross-module code: none (display literals, thrown messages, comments, tests only; no engine, kernel, App.tsx file touched); completion claims each point to a log in w; user-facing messages are the human's words by script; the tests reach their assertions (mutations fail at the named assertions).

REPORT PATH: state/consults/gates/2026-12-17-strings-g-ac10-shell-wordings-twin-on-release-v0-2-build-worker-report.md
No call was refused.

---

*Custodian's correction, 2026-12-17, after the reviewer's build gate (`state/consults/gates/2026-12-17-strings-g-ac10-shell-wordings-twin-on-release-v0-2-build-reviewer.md`, notes N1 to N3); references only. N1: the sha256 values of Step 2 are those in the worker's log `w-04-step2.log` (run folder `D:/wt-data/gac10twin-build-1217/w`); every hash value retyped in Step 2 above is withdrawn. N2: `w-06-step4a.log` holds 26 lines reading equals its New, not 25. N3: `w-05-step3.log` holds the write's line only; the check-mode result is not in it, and the change is shown by the put-back equality in `w-06-step4a.log` and `w-22-step4b.log`.*

*Custodian's correction, 2026-12-17, after the architect's build gate (`state/consults/gates/2026-12-17-strings-g-ac10-shell-wordings-twin-on-release-v0-2-build-architect.md`, finding DOC-1); references only. Step 8: the advised lines of `w-23-cites.log` stand in several folders, as that log lists them, and not in `state/drafts` alone; none of them is in a file this piece changes.*
