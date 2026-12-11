Merge check: PR #372 at 3f4cbcff5d051a543b6e463878a1f9a8236f5103
Verdict: MERGE

Written by the advisor on 2026-12-10. The clock read 08:26Z when I last read the pull request, its checks and main's runs. Main was 86bb165a102a916e0722a52d2cd230f0eccd69aa. The piece is milestone 5's PR A: the attention strip and the Problems tab (node `shell-migration-milestone-5`, branch `cut/shell-migration-milestone-5-pr-a`).

This check ran in two steps. At the merge request I found that the pull request itself held, and that the closing amendment (Amendment 50) left out records which my earlier rulings had placed in it. One of them was an observation that had never been run (ADV-2026-12-10-13, ADV-2026-12-10-15). I wrote no verdict then. The observation is now made and Amendment 51 is on main. This is the first verdict for this head.

**The seven checks.**

1. The pull request is the custodian's own, from a branch of this repository, based on `main`, out of draft. GitHub gives it MERGEABLE and CLEAN. Its title and body hold no profile path.

2. The head and the gates.
   - The form gate is the architect's: three FAILs, then PASS WITH NOTES at 49a69647 (row 879).
   - The build gate, the reviewer's: FAIL at 12a9aa98 (row 892), then the read part PASS WITH NOTES at 84de1443 (row 937) and the run part PASS WITH NOTES at 260d81f1 (row 940). Between them stand the reviewer's three narrow reads of the test commits f1a32558, 093a5c6d and 4caf319d, and its statement on the words commit 84de1443.
   - The build gate, the architect's: PASS WITH NOTES at 9d990d79 (row 898), and its narrow read of the plan's rules and the ADR texts, PASS WITH NOTES at 806ad308 (row 899).
   - 05f49dac is the merge of main at ebb04c7c. The reviewer's narrow read of it is HOLDS WITH NOTES (row 1054).
   - 3f4cbcff is one words commit on top: four replacements in `frontends/shell/e2e/README.md`, `conditions.mjs` and `conditions-baseline.mjs`, comments and README text alone. By my script each Old stood once at the merge commit, and the merge commit's three files with the four pairs applied equal the head's files byte for byte. ADV-2026-12-10-08 and ADV-2026-12-10-09 item 1 ruled the pairs with no re-gate.

3. The reports, and what closes each finding.
   - Read by me whole, for this check: the form gate's fourth attempt; the reviewer's first attempt, its second attempt and its run part; the architect's build gate and its narrow read; the three narrow reads of 2026-11-29 and the statement on 84de1443; the narrow read at 05f49dac; the base series' two reports at 6bc40126 and the head series' report at 260d81f1; both tester reports of the series at 3f4cbcff; the tester's report of the late `Completed` observation.
   - Not read: the form gate's first three attempts, each a FAIL that the fourth answers; the reports of rows C-E1 and C-E2 at 4caf319d; the workers' reports.
   - The form gate's D-8, D-9 and D-10 are carried in Amendment 7. By script each New stands there once.
   - The first attempt's C-1 and E-1 are closed by the fix at 7c18e29f and by the re-sweep (Amendment 11); the second attempt passed on them. Its D-1 to D-6 are recorded in Amendments 50 and 51.
   - The second attempt's D-1 to D-6 and the run part's D-R1 are in Amendment 50. By script the fenced D-R1 text equals the reviewer's New with the one span that ADV-2026-11-30-15 item 5 changes.
   - The architect's D-1 to D-3: by script each New stands once at the head and each Old not at all. Its D-4 and its list of what the closing amendment must record are met by Amendments 50 and 51; I went through that list line by line.
   - The narrow read at 05f49dac gave three pairs of words. They are in the words commit with the pair of ADV-2026-12-10-08.
   - No finding is open.

4. Nothing on the piece waits for a ruling. The ruled words, by script:
   - S-1, S-3, S-4, S-5, S-6 and S-10 each stand once as a literal in `frontends/shell/src/conditions/conditionsConstants.ts`, equal to ADV-2026-11-23-30 as filed. None carries the placeholder mark, as that ruling has them.
   - KL-A, KL-D and KL-E stand once each in `KNOWN-LIMITATIONS.md` as items 77, 78 and 79. KL-B and KL-C are not there; they are PR B's.
   - The replacement words of the three narrow reads of 2026-11-29 that I tried, ten of them, each stand once at the head.
   - Of the five fenced texts of Amendments 27 and 30, the four that are mine stand byte for byte in ADV-2026-11-29-19 and ADV-2026-11-29-24. The fifth is the reviewer's.
   - The human's sighted strings: the marked strings of `StudioLayout.tsx`, `App.tsx` and `contributions.ts` are the same set on main and at the head. In `surfaceRegistry.ts` one statement gains the word Problems and keeps its mark. The piece changes none of the strings of the human's message ADV-2026-12-06-14.

5. The files. Against main the diff is 27 files, 2,519 lines added and 141 removed. By the command of the form's section 7 it is 24 files and 2,598 lines, against a ceiling of 3,094. Every file is in the form's list as its amendments have it. Nothing is under `src-tauri/`, `capabilities/`, `protocol/`, `kernel/` or `engine/`. No dependency, lockfile, workflow, licence or mod file is in it. `frontends/shell/package.json` gains the two script lines `e2e:conditions` and `e2e:conditions-baseline` and nothing else.

6. The piece does what was ruled. One store in the page holds what needs the operator's attention. The strip shows the most urgent, the Problems tab lists the rest, Dismiss ends one, and a successful open ends them all. A late result of an earlier open is dropped by its generation.
   - The series at the final candidate ran in two parts, because a call of the first tester was refused by the harness's permission check and that tester stopped (ADV-2026-12-10-12). All eight suites are green at 3f4cbcff: `conditions` 12 of 12, `conditions-baseline` 12 of 12, `refusal-contract-baseline`, `reopen`, `console`, `publish`, `selection` and `colour-refill`. The skips are the suites' own: MEASURE' in `console`, EXPIRED' in `publish` and EXPORT-TODAY in `selection`.
   - The base series at 6bc40126 and the head series at 260d81f1 are 24 suites with a verdict, all green, and two instruments that ran and give no verdict.
   - The late `Completed` observation. My ruling ADV-2026-11-24-09 item 5 asked for it, and its item 6 kept the piece a draft until it was recorded. It was never made; the custodian's amendment left it out of what was owed, and I did not catch it before today. It was made once on 2026-12-10 at this head, by a tester who built none of the piece: with the guard of `onDeliveryCompleted` alone removed, the named test of `App.lateResult.test.tsx` failed at its assertion that Cancel is shown, line 739, as predicted in a file written before the run. I read the report whole and read that line and the guard's line at the head. The guard was put back and the file's hash is the head's. The dated comment line lands with PR B (ADV-2026-12-10-15 item 4).
   - Amendment 51, headed as written after the outcomes and after the merge request, holds the records (a) to (i) of ADV-2026-12-10-13 item 2 and the record of that run. I read it against my list and against the reports it cites. By my reads: every line number I tried holds the line it names (43 lines in nine files at the head, and seven lines of the form); the store's file has the same hash at 7c816dd4, at 84de1443 and at the head; the first attempt's two D-2 replacements stand once and their Olds not at all; its fenced D-5 text equals the report's; the two run ids of D-6 are a failed and a cancelled run at the commits named; the counts of the two suites equal the reviewer's. The amendment holds no profile path.

7. The checks at the head are green, all eight: the sign-off check, the profile-path scan, the two ported-notices runs, the two tauri builds, and the two runs of typecheck, build, vitest and cargo test. The branch last took main in at ebb04c7c. Since then main changed paths under `state/`, `governance/` and `site/` only, none of them the piece's. Main's push runs are green at ebb04c7c (seven), at 29222b8b, 10efbfe2, 633eac6d, ab80ebdd and 11ccc79d (four each), and at 86bb165a (four, read at 08:26Z).

**The security posture.** The human's message ADV-2026-11-26-21 item 4 lets me rule that a piece changes none of it only when the piece's gates say so in so many words.
- The reviewer says "changes nothing" for all three points in each of its three reports that came after that message: the read part at 84de1443, the run part at 260d81f1 and the narrow read at 05f49dac.
- The architect's two reports are of 2026-11-24, before that message. They hold no sentence on the posture, for or against.
- I take the reviewer's three statements as what the message asks, as ADV-2026-11-30-15 item 1 did. The piece is page code alone: no command, no capability file, nothing of `docs/09` and nothing of the data plane's admission. I have told the human of this basis in the day's digest, so that they can ask for the architect's sentence.

**For the human's sight.** The six strings S-1, S-3, S-4, S-5, S-6 and S-10 go to main in my words, without the placeholder mark. The human's sight of them is row AF6 of the walkthrough's Part AF, owed until a sitting has run it (the architect's note N-2).

**Order.** The form's section 9 puts this merge after the tag. ADV-2026-11-30-15 ruled the order since: main takes work while `release/v0.2` is its own branch. PR B merges after this piece and carries the dated line of the late `Completed` observation.

I found no reason to hold.

**Read again at 2026-12-10T08:27Z, before the merge.** The head is 3f4cbcff5d051a543b6e463878a1f9a8236f5103, out of draft, MERGEABLE and CLEAN, and its eight checks pass. Main is 86bb165a and its four push runs there are success. The newest filed directives are my rulings ADV-2026-12-10-13 and ADV-2026-12-10-15; no message of the human puts this piece on hold.
