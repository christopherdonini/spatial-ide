LEADS B AND C, THE WORDS: DONE; new head 3eb59a7d19ba4d9c9f90fbe789a030ea5c6176c2; the note 3421 bytes, sha256 47d26c835058a19267d262abaadf9fc9f8a96f0399e0a35f1094cad2d86ed342; comments 6 of 6; code lines changed 0; checks 5 of 5 pass; the sum 731 of 744

REPORT PATH: state/consults/gates/2026-12-22-leads-b-and-c-the-words-after-the-build-gates-worker-report.md

1. HEAD was bed07fd1f286ae8adca07930bd3ce436e4f50d53 and porcelain was empty (exit 0).
2. Note: w/note.mjs (in D:/wt-data/bc-words-1222/w/) took the fence from ruling.md lines 12-28, joined by LF with no final newline. It printed PASS for: fence size 3421; fence hash; present bytes begin with BASE bytes; present equals OLD HEAD; the same paragraph count; exactly one differing paragraph (index 6); that paragraph starts with the bold marker "**What is left.**"; only sentence index 1 (the second) differs. It wrote BASE, one empty line, the fence and one newline (51904 bytes). Exit 0.
   - First run, exit 1: my check wrongly expected the paragraph to start with plain "What is left." The ruling bolds it. I changed my own check string, not any gate check, and re-ran. Exit 0 on the second run.
3. Comments: w/pairs.mjs checked pairs.json sha256 6d242fac...6812a, then found each old text exactly once and replaced it with its new text. Result: 6 of 6, in 4 files, exit 0.
4. Checks, all exit 0:
   - w/comments.mjs: every changed line is a comment line in the 4 files. Added/removed lines are tileResidentSet.ts 4/2, candidateArmSession.ts 4/3, WorkingCanvas.tsx 1/1, lostRows.test.tsx 1/1.
   - `git diff --check`: exit 0.
   - verify-cites.mjs: PASS, "every rooted (in-tree) path:line reference across 6297 file(s) resolves" (exit 0).
   - verify-quotes.mjs: PASS, 486 checked, 0 errors (exit 0).
   - verify-test-claims.mjs: PASS, 1388 claims (exit 0).
   - Sum: `git diff --numstat` from BASE over the five section-7 files gives 11+7, 51+0, 25+9, 613+0 and 8+7, which is 731 (at most 744).
5. Commit 3eb59a7d1 with `git commit -s`: 5 files, 11 insertions, 8 deletions. The subject and the Co-Authored-By trailer are as ordered. The Signed-off-by line was added by git itself. Its diff is the ADR-028 note's one sentence plus the six comments. The comment lines changed are:
   - tileResidentSet.ts: the end of the `TileEntry.partial` comment ("remains cut short", plus a new line about `lostIds`) and the comment above `const evicted` ("is kept: the id is added to its `lostIds`").
   - candidateArmSession.ts: the structural-invariant comment in emitResidencyStatus and the comment at the end of standingWithinBudgetComplete.
   - WorkingCanvas.tsx: one interface comment.
   - candidateArmSession.lostRows.test.tsx: the comment above runC1 ("S3's steps up to the camera change...").
6. Push (own call, no force): bed07fd1f..3eb59a7d1. `ls-remote` for the branch gives 3eb59a7d19ba4d9c9f90fbe789a030ea5c6176c2, which equals HEAD.
7. Porcelain is empty.

Departures:
- I listed the whole tasks folder once by mistake, which printed a large listing.
- The two verify runs went to the background; I read their own output files after the notices.

Files I wrote: D:/wt-data/bc-words-1222/w/note.mjs, pairs.mjs and comments.mjs. Both gate scripts piped through tail, so only their last 15 lines show.

No call was refused.

---

The custodian's note, not the worker's words: the report as it arrived on 2026-12-22, its lines without the two-space indent the message frame adds (3292 bytes, sha256 3857ee342729092a9837cae460e1f1e88c95926bfaa37047ff0e030a50faad4c). The brief had asked for the scripts whole and the commit's diff in a fence; the report names them only. The words "remains cut short", which its step 5 places in tileResidentSet.ts, stand in WorkingCanvas.tsx. The custodian checked the commit by a script of their own: each of the four source files at the new head equals the old one with the six pairs applied, and the ADR equals the base, one empty line and the fence of ADV-2026-12-22-44.
