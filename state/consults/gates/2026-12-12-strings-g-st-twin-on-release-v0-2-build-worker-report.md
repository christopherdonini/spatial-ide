# G-ST's twin (strings-g-st-twin-on-release-v0-2), the build worker's report: published 6442c3ad

*Filed by the custodian. The report of the worker (Sonnet), the build of G-ST's twin under its form (`governance/forms/frontends/G-ST-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md`, Amendment 1); by the facts script its first call was at 2026-12-12T21:27:12.563Z and its last at 2026-12-12T21:36:30.575Z, on claude-sonnet-5-5 alone, its calls Bash 80, Read 6, Write 12, SubagentHandback 1; the 40 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it; the script lists four Bash commands that name the main checkout; its brief named the main checkout for the worktree to be made from it and for the sources to be read by git at named commits. Received before 2026-12-12T21:37:05Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (7680 bytes, sha256 0d37f9d19a0944def5003be2c16aa4be5766f1e0771454adabdf3e36e9deb2dc). Nothing is changed. The report says it is shorter than its brief asked; both gates read the commits and the logs it names (the reviewer's items 8 and 9).*

---

G-ST TWIN BUILD: PUBLISHED 6442c3ad0f1ec13f63def480344295d015ed71c6; tests commit 413a71dc (full hash: git -C D:/wt/gst-twin rev-parse 413a71dc); +62/-61 over 11 files (123 lines); residencyStatus.ts 507 lines, in place yes; red first 18 of 18 (tests changed 18, all failed at their New, none elsewhere); mutations as predicted 4 of 4 in substance (see the mutation note: my script printed NOT-AS-PREDICTED because of a name matcher, not a result); verify exit 0; cites exit 0

NOTE ON FULLNESS: this report is shorter than the brief's list. The verbatim hunks and each run's lines are in the pushed commits and in the logs under D:/wt-data/gst-twin-1212/w (named below). I did not paste every hunk.

Base: 68e6997b8624cb3645a283df4820e643539afbec (confirmed by rev-parse). Form binds; brief and form did not differ anywhere I met.
Numstat vs base: KNOWN-LIMITATIONS.md 4/3; MANUAL-WALKTHROUGH.md 7/7; layout.mjs 1/1; open-fills-fit-view.mjs 2/2; regression.mjs 3/3; App.streamFailure.test.tsx 2/2; candidateArmSession.refusal.test.ts 7/7; candidateArmSession.test.ts 1/1; candidateArmSession.ts 1/1; residencyStatus.test.ts 15/15; residencyStatus.ts 19/19. Total 62/61, 11 files, 123 lines (ceiling 320).

Step 6 (w-06-checks.txt, exit 0, 50 OK lines, final line CHECKS-OK): numstat paths all in the 11; in place (every -U0 hunk of residencyStatus.ts deletes as many as it adds; hunks at 131,351,356,389,444,448,452,459,487,492); each of New-C1, C2, W1, W2, S-C1, S-C2, S-C1-v02, p3b found exactly once; line 448 equals L448 at line number 448; line 449 ends "without a frame." + one space + p3b; S-C1-v02 follows S-C1 with one space; lines 451 and 458 byte-equal to base; no Old (diff minus line, except the two timing lines) left in any changed file; Old-C1/C2/W1/W2 absent; suite plus lines stand; KNOWN-LIMITATIONS item 68 unchanged.

Step 3 files (w, each from a script, w-03-texts.mjs; sizes in bytes, sha256):
- w-03-text-New-C1.txt 109 40d039f4845b31016a8ce6fed4d24ee01cf4cac87934213ca5c8edf75b246624
- New-C2 147 d2bc9323d6fdd67ad2ac5834392e05acc3022dfe9d701267081beed93dbcc6ad
- New-W1 74 df09a52d067519963c3a90c675bf4e1a46765c6f84d5c250e419abc69f708bf5
- New-W2 69 98471b397849cc749fa66911085dc4345f3c3d0542c6a106a2a92530b7d5db80
- S-C1 469 564c21daec613b23f015238c56f96bb0d6139b912071ee4b9f8d65c3e32fa33b
- S-C2 458 b5926cc34c1fc45d85ec7c14ddf488e417a325b630a35c662c3459d6643f5abc
- S-C1-v02 361 58a25ed338cd7d863f3a64d041352d3676bdb0712cf234cd531793f68a187748
- p3b 307 b8a23907d8030cbb2fe040652c872c65d9348af63737a82a64a7642b387cbfe4
- L448 128 6666a2a008b914c7eb196c086c7521c5b4de9f4be92432585c41fb0983c651f6
- (also Old-C1 59, Old-C2 160, Old-W1 66, Old-W2 60, for the mutations)
Source checks (15 OK, script exit 0): twin §0.1 News and Olds equal G-ST §0.1's; W1/W2 equal the human lines of block (iii); C-1/C-2 News and Olds equal ADV-2026-12-06-08 items 2 and 3 fences; L448 equals ADV-2026-12-12-17 item 1's line; p3b starts "In a session opened from a project," and ends "holds the project."

Hunks: the source and suite/test/doc changes are the diff's plus lines (script checked each Old, exactly once; walkthrough and KNOWN-LIMITATIONS rows applied per change run because the branch's context rows M8/M10 differ from main's, minus lines matched exactly once). The hunk 441 treatment: lines 444, 445, 452, 453, 454, 459 take the diff's plus; 448 takes L448; 449 lengthened; 451, 458 kept. Piece name in rows and the KNOWN-LIMITATIONS note is strings-g-st-twin-on-release-v0-2. To read every hunk: git -C D:/wt/gst-twin diff 68e6997b8624cb3645a283df4820e643539afbec 6442c3ad0f1ec13f63def480344295d015ed71c6.
Renamed tests (base name -> new name, from the diff):
1. "candidate, within budget: 'Showing all {N} features in view'" -> "candidate, within budget: the sentence says all features in view are shown and counts those loaded"
2. "candidate-over-budget, NOT stalled: byte-identical to the pre-existing wording -- the ordinary over-budget sentence is unamended" -> "candidate-over-budget, NOT stalled: the ordinary over-budget sentence alone, with no suffix"
3. "candidate-within-budget, settled: 'complete': byte-identical to the pre-existing 'Showing all N' wording -- no new string needed for this classification" -> "candidate-within-budget, settled: 'complete': the same within-budget sentence as an unsettled one, with no suffix"

Date: written 2026-12-12; `date -u +%F` output 2026-12-12 (date -u: Sat Dec 12 21:28:22 UTC 2026). Same in every place (the form's Amendment 1 item 10).

Runs table (all in w; PREFIX TMP/TEMP used; each in a shared hold):
| run | exit | log | result |
| npm ci bundle-viewer | 0 | w-01-npmci-bundleviewer.log | porcelain empty |
| npm ci shell | 0 | w-02-npmci-shell.log | |
| npm run build shell | 0 | w-03-build-shell.log | porcelain empty after |
| red first | 1 | w-04-red.log | 4 files failed, 18 failed/147 passed (165); all 18 at New strings. Assertion lines: App.streamFailure.test.tsx:218; refusal.test.ts:259, 278, 332, 354, 369 (both SR-B2-open), 391, 515; candidateArmSession.test.ts:4025; residencyStatus.test.ts:21, 33, 78, 85, 134, 155, 170, 593 |
| green | 0 | w-05-green.log | 4 files, 165/165 pass |
| verify | 0 | w-08-verify.log | 123 test files, 1570 tests pass |
| cites | 0 | w-09-cites.txt | "verify:cites PASS ... 3901 file(s)"; 267 loose references advised, none mine |
Mutations (w-10-mut.log, w-10-M-SL1..4.log, at head 6442c3ad; each failed by test name at assertion lines): 
- M-SL1: 5 failed (within budget renamed; settled complete renamed; U-FL3 candidateArmSession.test.ts:4025; SR-A4 refusal:278; SR-A-apply-success refusal:515); also residencyStatus.test.ts:21, :155.
- M-SL2: 8 failed (NO honest total :33; NOT stalled :78; stalled :85; settled partial :134; both stalled :170; SR-A3 refusal:259; SR-C :332; SR-C2 :354).
- M-SL3: 4 failed (APP-SR1 App.streamFailure:218; SR-B2-open x2 refusal:369; RS-F1's test residencyStatus.test.ts:593).
- M-SL4: 2 failed (SR-B2-apply refusal:391; RS-F1's test residencyStatus.test.ts:593).
Mutation note: my script printed "missing RS-F1 / extra reduces to its status..." for M-SL3 and M-SL4. That is the test's title ("reduces to its status; reads W1 without a frame and W2 with one; ...") being the RS-F1 test (describe "RS-F1: candidate-first-look-failed"); RS-F1 is the describe name, so my matcher failed on the name. The failed sets are exactly the table's. The script's last line, MUTATIONS-NOT-AS-PREDICTED, is for that matcher only. sha256 of residencyStatus.ts before and after each: af0710f54bb7e03f212452006becd3c52c9af41fd1a425515e71aef8cea32f7b, restored every time. Porcelain empty after.

Publish: porcelain after = empty. ls-remote: 6442c3ad0f1ec13f63def480344295d015ed71c6 refs/heads/cut/strings-g-st-twin-on-release-v0-2. No PR opened. Both commits signed off (git commit -s), trailer as briefed.
df -m: start C 44492 MB free, D 216633 MB; end C 44484, D 216141. Nothing removed.

Files read: the brief's w-00 sources (form, G-ST form, three directives), the diff, the branch's source files at the named lines, my own scripts and logs. Needed and not given: none. Departures from brief/form: (1) the date via env GST_DATE from date -u +%F because node's execSync used Windows cmd; (2) walkthrough/KNOWN-LIMITATIONS hunks applied by change run (branch contexts differ); (3) the cites check ran in the foreground at the same time as verify was running in the hold (it is light, not heavy). No form clause left open, nothing stopped. Off-scope noticed: none. Model: Sonnet 5.5 per the harness note.

REPORT PATH: state/consults/gates/2026-12-12-strings-g-st-twin-on-release-v0-2-build-worker-report.md

No call was refused.
