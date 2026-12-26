A MOVE AFTER A CANCEL, THE WORDS: PUBLISHED 59ad4c8efde795a3ecaed6dcb767993c0e65297e; main 9a0d6a34f taken in, conflicts 0; the piece's lines unchanged yes; every text as fenced yes; code lines changed 0; suites 156 passed 0 failed; cites 0, test-claims 0, verify-mutation 0; size 224 lines in 6 files; floors held yes

COMMITS (both signed off; trailer names Claude Sonnet 5.6)
- fcf25c28b20376a5e33c0b2b58d93016e15e2d4a, parents bb7f2c6e and 9a0d6a34f. "chore: main taken in, 9a0d6a34f (a-move-made-after-a-cancel-before-the-first-load-has-ended-is-not-filled)"
- 59ad4c8efde795a3ecaed6dcb767993c0e65297e. "docs: a move after a Cancel during the first load: the words after both build gates, and a row of the walkthrough (a-move-made-after-a-cancel-before-the-first-load-has-ended-is-not-filled)"
The remote head equals the local head (compared after the push), and status is empty. I changed nothing on pull request 502.

PRINTED ANSWERS, MERGE (w-01, before the commit)
- The piece's own added and removed lines are unchanged: yes (212 lines each side).
- Main changed 49 files since 875eae48: governance, state and site files (list in w-01-main-files.txt). Those the piece or this job also changes: none.
- `git diff --cached --check` against main: rc 0. Unmerged paths: none. Conflict-mark lines added against main: 0.

PRINTED ANSWERS, WORDS (w-03)
- Day (UTC) 2026-12-26, as required.
- All 19 numbered inputs match expected.json in bytes and sha256. The four files matched `before`.
- Each of the nine Old texts stood once and was replaced. The ADR note was appended.
- All four files match `after` in bytes and sha256.
- Changed files: 4 (KNOWN-LIMITATIONS.md, ADR-028, frontends/shell/MANUAL-WALKTHROUGH.md, candidateArmSession.ts).
- Session file: 14 changed lines, not comment lines: 0.
- ADR-028 before its new end equals HEAD byte for byte: yes.
- Walkthrough: added 1, removed 0.

RUNS at 59ad4c8e, one shared hold (date -u)
- `npx vitest run`: 17:15:10Z to 17:16:45Z, exit 0; test files 156 passed (156), tests 1942 passed (1942). The known notices time limit did not show.
- `npx tsc --noEmit`: 17:16:45Z to 17:16:57Z, exit 0, empty log.
- `npm run build`: 17:16:57Z to 17:17:34Z, exit 0. The log carries the chunk-size warning.
- Status after the runs was empty.
- Hold lines: MACHINE_HOLD shared (cores 0-15, affinity FFFF); C and D above floor before and after; MACHINE_RELEASED. The background command exited 0.
- `verify-cites`: rc 0, "verify:cites PASS", 7031 files, 329 loose references advised.
- `verify-test-claims`: rc 0, PASS, 1506 claimed tests across 438 files.
- `verify-mutation`: rc 0, PASS, all 9 new tests have a recorded mutation naming them. It checks the record only and ran no mutation.

FIGURES, 9a0d6a34f...HEAD
The piece is 6 files, 209 insertions and 15 deletions (224 lines).

| File | Added | Removed | Total | Estimate / ceiling (section 7) |
|---|---|---|---|---|
| candidateArmSession.ts | 21 | 6 | 27, of them 9 of code (8 added, 1 removed) | 30 / 44, of them 9 of code |
| residencyStatus.ts | 3 | 3 | 6 | 4 / 8 |
| candidateArmSession.fitAfterMove.test.tsx | 177 | 3 | 180 | 175 / 240 |
| ADR-028 | 4 | 0 | 4 | 3 / 6 |
| KNOWN-LIMITATIONS.md | 3 | 3 | 6 | 6 / 10 |
| MANUAL-WALKTHROUGH.md (Amendment 2) | 1 | 0 | 1 | 1 / 2 |

- No row is over its ceiling.
- The comment of term (vii) stands on a code line and is counted as comment, as section 7 says.
- The words commit alone is 4 files, 17 insertions and 8 deletions: KNOWN-LIMITATIONS.md 3/3, ADR-028 4/0, walkthrough 1/0, session file 9/5.

DEPARTURES
- The tool moved the first `verify-cites` run to the background. Its own log ended in PASS, but my exit-code echo had gone to the task's output file, which I do not open. So after its notice I ran the check once more, in the background, with the exit code written to my own log (w-12-cites-rc.txt, rc 0 at the same head).
- While the hold run was still going I made one no-op `echo` call, against the one way to wait. It read and changed nothing.

SELF-CHECK
- Cross-module code: none, only words and comments changed.
- Completion claims: each rests on the script logs and runs above.
- User-facing text: the texts are the ruled fences, checked by bytes. I did not judge their truth against the code; the reviewer's narrow read does that.
- Tests: none added by this job.
- Model: Claude Sonnet 5.6, no override known to me. No context handoff.

Logs are in D:\wt-data\mc-words-1226\w.

REPORT PATH: state/consults/gates/2026-12-26-a-move-after-a-cancel-during-the-first-load-is-filled-words-worker-report.md

No call was refused.

---

The custodian's note, not the worker's words: filed as handed back, unchanged. In its first line the 156 are test files; the tests are 1942, as its list of runs says. The custodian compared by command the two commits with their parents and the remote, the empty status, the lines by file, the piece's own lines before and after main was taken in, the comment lines of the session file, and the result lines of the suite: each as the report says. No records gate ran beside its suite.


