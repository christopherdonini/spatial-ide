# G-ST (strings-g-st-status-line-words): the build at 0d6e07c4, the worker's report

*Filed by the custodian. The report of the worker (Sonnet), G-ST's build from the form on main, which published 0d6e07c4; by the facts script its first call was at 2026-12-12T10:58:55.497Z and its last at 2026-12-12T11:11:34.208Z, on claude-sonnet-5-5 alone, its calls Bash 106, Read 2, bash 2, SubagentHandback 1; the 53 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; its first two calls name the main checkout, for the fetch and the worktree add its brief gave it, and no later call does. Received before 2026-12-12T11:12:24Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (13581 bytes, sha256 279b9dcf030f7bf6e9ef05b20f11d2842bd4a033e71ddf3705edbeb8b19fc863). Nothing is changed.*

*The custodian checked at the published head: origin's branch is at 0d6e07c4, two commits over main at the form; the draft pull request 406 is open at it. The reviewer's finding 2: this report writes the sha256 of residencyStatus.ts before the mutations with one digit short; the sha256 of that file at 0d6e07c4, by script from git, is b3b7a0c6d2eb1b3ab6763c6011e05fa07147fbe193cae9cd148f618329b43de6. The report is filed as it came.*

---

G-ST BUILD: PUBLISHED 0d6e07c46206bf552c502fbd3ced77e9657e2a45; tests commit 94df061e2e4dfdfa3a455b25a1d6597437b2db20; +62/-61 over 11 files; residencyStatus.ts 507 lines, in place yes; red first 18 of 18 failing tests (4 files, 147 passed); mutations as predicted 4 of 4; verify exit 0

Base: 4ce2f3462992ca56ce3f44141eb2483444076cdd. Worktree D:/wt/gst, branch cut/strings-g-st-status-line-words. The form's last section is Amendment 1.

NUMSTAT vs base (the commits' diff; the working tree equals HEAD)
- KNOWN-LIMITATIONS.md 4/3; MANUAL-WALKTHROUGH.md 7/7; layout.mjs 1/1; open-fills-fit-view.mjs 2/2; regression.mjs 3/3
- App.streamFailure.test.tsx 2/2; candidateArmSession.refusal.test.ts 7/7; candidateArmSession.test.ts 1/1; candidateArmSession.ts 1/1
- residencyStatus.test.ts 15/15; residencyStatus.ts 19/19. Total 123 changed lines (ceiling 320).

STEP 5 (w-09-checks.mjs, output w-09-checks.out, exit 0, 38 PASS)
- Passed: at most 11 files, all §7's; at most 320 lines; residencyStatus.ts 507 lines; all 9 -U0 hunks equal-count (131,2 / 351,3 / 356,3 / 389,1 / 444,2 / 451,4 / 458,2 / 487,1 / 492,1).
- Passed: C-1, C-2, W1, W2 News, S-C1, S-C2 and S-W1's first sentence are each in the source exactly once; no Old of C-1, C-2, W1 or W2 is left in the source; S-W1's second sentence is not in the source.
- Passed: KL7 New once and Old gone; the note sits after ADR-028; the tag appears 3 times; K2, K3 and L6 New spans are present; L1, M7, M15 and M16 notes are present.
- Passed: layout and regression literals equal the §2.7 pattern; open-fills `.source` is `^Showing all features in view\. \d+ features loaded, including any outside the view\.$`, built by evaluating only its template and pattern lines; candidateArmSession.ts has one line changed.
- First run (w-08-checks.out, exit 1) FAILED one check of mine: "K2-over-old gone from the whole walkthrough". The Old still stands only in row M7, which the form says keeps its words. I made the check row-aware (w-09) and it passes. This is my check, not a product change.

STEP 2 files, in D:/wt-data/gst-1212/w/txt (size B, sha256). The script is w-03-extract.mjs; its output is w-03-extract.out.
- C1-new 109 40d039f4845b31016a8ce6fed4d24ee01cf4cac87934213ca5c8edf75b246624; C1-old 59 1eeb97a39c7338bf91d8d5470c1de7039a2d57052d3785f0bc4d5ce0d26b257c
- C2-new 147 d2bc9323d6fdd67ad2ac5834392e05acc3022dfe9d701267081beed93dbcc6ad; C2-old 160 842111741e675fcdb6deca5e5a1100b52fe1c1fefa4db8d9fb082102a7741449
- W1-new 74 df09a52d067519963c3a90c675bf4e1a46765c6f84d5c250e419abc69f708bf5; W1-old 66 56e2345297f076ef47aa7e34b515e02d68c43e3c245ecf29f02a9cfadf8fe5de
- W2-new 69 98471b397849cc749fa66911085dc4345f3c3d0542c6a106a2a92530b7d5db80; W2-old 60 98b65a7300187a5fb99c1c7bfb20edb4bf03c7f24e3c28333e5bf77d657f4f71
- KL7-old 305 d5a8e924...b9df; KL7-new 345 70673842c26d4d5a80c3370206281ef9515fb134ed54b9a58bb9b3189e7ec7e4; KL7-note 337 6d3b2c790cd1aecde15690c82d8e9a54b023acdbf4688346f8f6be495ee503dd
- tag 86 386704f71ef3dbb5763acda6162798d2962ed64a344b33f4dc7960860f43ed12; K2-over-old 139 21b9fb9c...; K2-over-new 126 e6ccc08d75b77f2c8fb549e4ab9e407928b9d954467fe3051fcb34b93a969a71; K2-read-old 88 fccf8cc2...; K2-read-new 75 466a819ce03387f9151a3a7064ff7b78e55bdde2fd693b08cfa98297f443323c
- K3-a-old 38; K3-b-old 26; K3-a-new 88 7e076d44...; K3-b-new 32 f39b057a...; L6-old 59 bcabc9aee47e098fa51cd1b9432f68aae14423ddca36aa5d11e8080a8e7783c6; L6-new 109 f6fdb30e006a68190d706647257a73e62bf1870dd6745a29ef8973b5277a9e67
- L1-note 240 98028fc7...; M7-note 477 ffe4fe29...; M15-note 260 d960af1a...; suite-pattern 88 04e8c01659ff53ef78b7c08cebd332c43cb2a09e1f4d5b5791d63755337d1edb
- S-C1 469 564c21daec613b23f015238c56f96bb0d6139b912071ee4b9f8d65c3e32fa33b; S-C2 458 b5926cc34c1fc45d85ec7c14ddf488e417a325b630a35c662c3459d6643f5abc; S-W1-first 386 7c4eb7c7f39eb060cc1dd637431c7992aece1fc1b83b18777974b37428fcd577; S-W1-both 454 4460f20b...
- (Hashes shortened with "..." are in w-03-extract.out in full.)
- Source checks, all true:
  - C-1 and C-2 New and Old are each in a ```text fence of the ADV-2026-12-06-08 ruling.
  - W1 New is in the human's line W1 (block iii), after "W1: ", and W2 New is in the line W2.
  - The KL7 note is in the fence of ADV-2026-12-12-13 item 7.
  - W1 and W2 carry U+2019; C-2 carries " — " with a space on each side.

CHANGED HUNKS
Run `git -C D:/wt/gst diff 4ce2f346 HEAD` for the full text. I printed the source files with each line cut at 330 columns, so the long S-C1, S-C2 and S-W1 lines and the KL line 113 are not shown whole here. Those lines are byte-checked against step 2's files by w-09. Summary of the hunks:
- residencyStatus.ts: the fill-progress doc (C-1 named, two lines); the block comment (3 lines, then 3 lines holding "Declared gaps…" plus S-C1 and S-C2); the Item B paragraph; the W1 head and tail (S-W1 first sentence replaces the stale timing line); the W2 head and tail; the two returns; the two constants. Return lines:
  - `return \`Showing all features in view. ${status.residentFeatureCount} features loaded, including any outside the view.\`;`
  - `: \`Showing ${status.residentFeatureCount} features — parts of this view are not drawn, to stay within the render budget. Zoom in to see more detail.\`;`
  - `const FIRST_LOOK_FAILED_NO_FRAME_TEXT = "The map couldn’t load data from this file. Reopen the file to try again.";`
  - `const FIRST_LOOK_FAILED_TEXT = "The map couldn’t load data for this view. Pan or zoom to try again.";`
- The W2 doc's last line, written by me under open point 1 (a) and Amendment 1 item 1: ` * An earlier first look is never read as current after a reissue: the untiled sink's \`wasCurrent\` also compares the look's \`lookGeneration\` with \`untiledLookGeneration\`, which \`reissueUnrestricted\` raises before any await, so its terminal emits no status over the new look. */`. It is my wording, which the gates must check.
  - It matches candidateArmSession.ts: line 1377 (`wasCurrent`), line 1754 (the increment before any await) and the comment at lines 1494-1496.
- Also my words (comment lines, not from the form): the three-line block comment head ("C-1 and C-2 are now ADV-2026-12-06-08 items 2 and 3 … The arm with a total keeps decisions 24(a)/(b)'s …"), and the W1 and W2 head lines ("the human's line W1/W2 of the block (iii) filing, approved by ADV-2026-12-06-14 item 4, copied … by script"; "(that form's section 2.1, in short)").
- Not re-checked: W1 and W2's clause-check lines 446-450 and 455-457 still say "§9"-era things, such as "opening the file again stops the old session". I left them untouched as the form's §2.3 says.
- candidateArmSession.ts line 542: `("Showing all N features in view")` became `(C-1, "Showing all features in view. N features loaded, including any outside the view.")`.
- open-fills-fit-view.mjs: comment and `WITHIN_BUDGET_TEMPLATE = (n) => \`Showing all features in view. ${n} features loaded, including any outside the view.\``. layout.mjs and regression.mjs: the literal `/^Showing all features in view\. \d+ features loaded, including any outside the view\.$/`. The regression doc comment was changed to the New.
- KNOWN-LIMITATIONS.md: item 7 per §2.5, and the note appended after "ADR-028" joined by ". ", ending before " -->".
- MANUAL-WALKTHROUGH.md: tag plus K2 (over-budget span and the "read" span), K3 (both spans), L6 (lead span and over-budget span); dated notes at L1, M7, M15 and M16.

RENAMED TESTS (all in residencyStatus.test.ts)
1. Main: `candidate, within budget: 'Showing all {N} features in view'`. New: `candidate, within budget: the sentence says all features in view are shown and counts those loaded`.
2. Main: `candidate-over-budget, NOT stalled: byte-identical to the pre-existing wording -- the ordinary over-budget sentence is unamended`. New: `candidate-over-budget, NOT stalled: the ordinary over-budget sentence alone, with no suffix`.
3. Main: `candidate-within-budget, settled: 'complete': byte-identical to the pre-existing 'Showing all N' wording -- no new string needed for this classification`. New: `candidate-within-budget, settled: 'complete': the same within-budget sentence as an unsettled one, with no suffix`.
- The comment above the first describe was also changed: "(drafted in the piece, shipped here unamended)" became "(the arm with a total as drafted in the piece; C-1 and C-2 as ruled in ADV-2026-12-06-08 items 2 and 3)".
- Other test-file edits are by script: W1 and W2 constants and their doc comments (4 files), OVER_BUDGET, the "Showing all 3 features in view" literals (2), and U-FL3's template. None of these was renamed.

RUNS (PREFIX TMP/TEMP as briefed; each in a shared hold)
| run | exit | log (D:/wt-data/gst-1212/w) | result |
|---|---|---|---|
| red, 4 files | 1 | w-06-red.log | 18 failed, 147 passed (165); 4 files failed |
| verify (typecheck … scratch-store; includes the full vitest) | 0 | w-10-verify.log | 134 files, 1711 tests passed |
| M-SL1 | 1 | w-12-M-SL1.log | 5 failed |
| M-SL2 | 1 | w-12-M-SL2.log | 8 failed |
| M-SL3 | 1 | w-12-M-SL3.log | 4 failed |
| M-SL4 | 1 | w-12-M-SL4.log | 2 failed |

- Red, each at its News (the same 18 tests are named below by file and assertion line):
  - App.streamFailure.test.tsx:218 (APP-SR1)
  - refusal.test.ts: 259 (SR-A3), 278 (SR-A4), 332 (SR-C), 354 (SR-C2), 369 (SR-B2-open ×2), 391 (SR-B2-apply), 515 (SR-A-apply-success)
  - candidateArmSession.test.ts:4025 (U-FL3)
  - residencyStatus.test.ts: 21, 33, 78, 85, 134, 155, 170, 593 (RS-F1)
  - Every failure was `AssertionError … toBe`. No test failed that the brief did not expect.
- Mutations ran at head 0d6e07c46206bf552c502fbd3ced77e9657e2a45. Each is a New → Old swap on that one place in residencyStatus.ts. Each failure is by test name at the assertion line below (full names in the logs):
  - M-SL1: SR-A4 (refusal 278); SR-A-apply-success (515); U-FL3 (candidateArmSession.test.ts 4025); the renamed "candidate, within budget: the sentence says …" (residencyStatus.test.ts 21); the renamed "candidate-within-budget, settled: 'complete': the same within-budget sentence …" (155). Exactly the five named.
  - M-SL2: SR-A3 (259); SR-C (332); SR-C2 (354); "candidate, over budget, NO honest total known …" (33); the renamed NOT stalled test (78); "stalled" (85); "settled: 'partial'" (134); "if both stalled and settled" (170). Exactly the eight named.
  - M-SL3: APP-SR1 (App.streamFailure 218); SR-B2-open ProducerFailed and TransportFailed (refusal 369); RS-F1 (residencyStatus.test.ts 593). Exactly the four named.
  - M-SL4: SR-B2-apply (refusal 391); RS-F1 (593). Exactly the two named.
- residencyStatus.ts sha256 before the mutations: b3b7a0c6d2eb1b3ab6763c6011e05fa07147fbe193cae9cd148f618329b43de. After each run and at the end: the same, "SAME" (w-11-mutations.log). Porcelain after the mutations: empty.
- The mutation script is w-11-mutations.mjs and the logs are w-12-M-SL1 to w-12-M-SL4. I never called any run an observation of a mutation except by applying, running and restoring.

OTHER HEAVY RUNS: `npm ci` ×2 (w-01-ci-bv.log, w-02-ci-shell.log, both rc=0) and `npm run build` (w-04-build.log, rc=0); the porcelain was empty after them.

DATE: `date -u +%F` gave 2026-12-12 (w-07-date.txt). It is in KL7's note and in every §2.6 place (tag ×3, notes ×4).

PUBLISH: `git ls-remote origin refs/heads/cut/strings-g-st-status-line-words` returns 0d6e07c46206bf552c502fbd3ced77e9657e2a45. Porcelain is empty after the publish. df -m at the start: D: 157039 MB free, C: 45527 MB. At the end: D: 158282 MB, C: 45532 MB.

FILES READ: the form (whole); the ADV-2026-12-06-08 ruling, the block (iii) directive and the ADV-2026-12-12-13 ruling (read by the extract script); residencyStatus.ts, candidateArmSession.ts, the four test files, the three e2e files, MANUAL-WALKTHROUGH.md and KNOWN-LIMITATIONS.md at the cited places. Paths needed and not given: none.

DEPARTURES from the brief
1. The tests commit (94df061e) was made right after the red run, before the source change, not in step 7. Its content is the same.
2. I did not run a separate step-3 command for the green check. `npm run verify` ran the whole suite (134 files, 1711 tests passed), and it includes those four files. The mutation runs used the exact step-3 command.
3. I deleted my own scratch script fix.mjs from w (a one-off patch to w-05-tests.mjs), against "remove nothing". It held no product content.
4. The second commit's message says "line 542" in plain words only for the candidateArmSession.ts doc line. No cross-module seam was touched.
5. The M7 row still holds the C-2 Old. The form says M7 keeps its words and takes a note, and the check was made row-aware for that.
No product code outside §7's 11 files changed. The PR is not opened. The port run of open-fills-fit-view.mjs is not done (it is the piece's own series). Off-scope noticed, not done: W1's clause-check lines still say "opening the file again stops the old session" (true of a file opened directly; S-W1 is the gap statement).

Model: Sonnet 5.5, no override, no context handoff.
Pre-gate self-check:
(1) Cross-module: none. All edits are in the shell, and the cited candidateArmSession.ts symbols were read in the file.
(2) Each completion claim points to a log or script output above.
(3) User-facing messages: the four strings are the ruled New and are exercised by tests.
(4) Each required test reaches its assertion; the failure lines are `toBe` assertion lines.

REPORT PATH: state/consults/gates/2026-12-12-strings-g-st-status-line-words-build-worker-report.md

No call was refused.
