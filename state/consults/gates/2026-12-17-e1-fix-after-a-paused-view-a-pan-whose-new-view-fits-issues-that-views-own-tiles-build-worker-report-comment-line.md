E-1 COMMENT LINE: pushed; from bc795b70; head 958db778; line 358 replaced, 818 to 900 bytes; numstat 1/1; tsc rc 0; verify-cites rc 0; verify-quotes rc 0; verify-test-claims rc 0

Steps (all rc 0):
1. Start checks (w5-01-start.log): HEAD bc795b70afef4eae089a8b88272694ee0434bf0b, porcelain empty, base 7e0a51574 is a commit, df C: 98320 MB, D: 188886 MB free.
2. Replacement by node script w5-02-replace.mjs. w5-02-replace.log whole:
 line number 358
 old 818 f9b4ca79164bf26e535b13e334ace7790cacb110054c50497bc1ceaa33f18697
 new 900 2f0c28743f5b378d5ce6cb1d9c8161b8a4883238da69b9e7f461d9f4c5de08cc
 lines before 508 after 508
 other lines differing from base: 0 (all byte equal)
 The script ran every pre-write check (LF only, one line holds the Old clause, 818 bytes and its sha256, input 900 bytes and its sha256, New clause once in the input) before it wrote.
3. Checks:
 - tsc in a shared hold, rc=0 (w5-03-tsc.log).
 - numstat: "1 1 frontends/shell/src/residency/residencyStatus.ts" (w5-04).
 - verify-cites PASS, rc 0 (w5-05).
 - verify-quotes PASS, rc 0 (w5-06). It moved to the background after 180 s. I waited for its notice and read my own log.
 - verify-test-claims PASS, rc 0 (w5-07).
4. Commit 958db77825646acd9920b2017f70396a3f252d49, `git commit -s -F` w5-08-message.txt.
5. Push (own call) bc795b70a..958db7782. w5-09-end.log: HEAD equals the ls-remote head of the branch; numstat from bc795b70 to HEAD is 1/1 on the one file; porcelain empty; df C: 98316 MB, D: 188886 MB.
No pull request opened.

Diff of the commit (byte-copied, verbatim; the unchanged context line is shown in full, the -/+ lines in full):
diff --git a/frontends/shell/src/residency/residencyStatus.ts b/frontends/shell/src/residency/residencyStatus.ts
@@ -355,7 +355,7 @@
- * Declared gap (ADV-2026-12-12-13 items 2 and 4; narrowed by E-1's fix, ADV-2026-12-16-23 item 2): after a camera change that brings the view back within the render budget while an Apply's, Clear's or refill's first look is still streaming, and whose plan leaves no tile to fetch, the over-budget sentence, its clause "to stay within the render budget" among the rest, stays up until the session next sends a status: at that change `handleViewportChange` sends `candidate-fill-progress` for the cleared budget flag only when its plan leaves tiles tracked (it also sends it there after a relinquished status and after a failed first look, whatever the plan leaves), and `emitResidencyStatus` sends nothing within budget while that look runs. Its behaviour goes to the node over-budget-sentence-stays-up-through-a-fill.
+ * Declared gap (ADV-2026-12-12-13 items 2 and 4; narrowed by E-1's fix, ADV-2026-12-16-23 item 2): after a camera change that brings the view back within the render budget while a reissue's untiled first look is still streaming (an Apply, a Clear, the Colour-by refill and the recovery offer's Recover can each start one), and whose plan leaves no tile to fetch, the over-budget sentence, its clause "to stay within the render budget" among the rest, stays up until the session next sends a status: at that change `handleViewportChange` sends `candidate-fill-progress` for the cleared budget flag only when its plan leaves tiles tracked (it also sends it there after a relinquished status and after a failed first look, whatever the plan leaves), and `emitResidencyStatus` sends nothing within budget while that look runs. Its behaviour goes to the node over-budget-sentence-stays-up-through-a-fill.
(The diff header lines and the "@@" hunk context were trimmed by me in this listing to the one changed pair; the commit's full diff is that pair alone.)

Files read: ruling and Amendment-5 source via git show at 7e0a51574 (ruling read whole; I did not separately read the form's Amendment 5); D:/wt-data/e1-gates-1217/in5/new-line-900.txt (read by script); D:/wt/e1fix/frontends/shell/src/residency/residencyStatus.ts (read and written by script).
Files written: D:/wt-data/e1-gates-1217/w5/ : w5-01-start.log, w5-02-replace.mjs, w5-02-replace.log, w5-03-tsc.log, m-01-hold.txt, w5-04-numstat.log, w5-05.full, w5-05-verify-cites.log, w5-06.full, w5-06-verify-quotes.log, w5-07.full, w5-07-verify-test-claims.log, w5-08-message.txt, w5-09-end.log.
REPORT PATH: state/consults/gates/2026-12-17-e1-fix-after-a-paused-view-a-pan-whose-new-view-fits-issues-that-views-own-tiles-build-worker-report-comment-line.md

Model: Sonnet 5.5 (by my definition). Self-check: no cross-module code; every claim above is backed by a log in the run folder; no user-facing message changed (comment only); the checks ran to their exit codes. Deviation to note: I did not read Amendment 5 of the form (only the ruling), which did not affect the replacement.
No call was refused.
