# shell-filter-panel-says-applied-after-a-refused-reopen: the words commit (ADV-2026-11-04-12 item 1), the worker's report

*The worker's two final messages, filed by the custodian byte for byte with the two-space indent the harness adds removed. The first (2027 bytes, sha256 fb94438b324aec965d94fb98951700847bf19cfab84549544723bdb7f34f99b5) is its stop at step 1, received before 2026-12-04T04:36:16Z. The stop came from the custodian's brief, whose comment-line check left out a line opening with `/*`; the custodian widened the check by message, and the second (3260 bytes, sha256 5849eef9683337d87c889b05d27957276a0cbde3038c19a2655978a5f52d722c) reports the commit a60788768eceab194742840113dcefc6c266f8e9 on cut/shell-filter-panel-says-applied-after-a-refused-reopen, received before 2026-12-04T04:38:44Z. It was dispatched as logged at 2026-12-04T04:35:16Z (date -u, the hold note). By the facts script, its records run from 2026-12-04T04:35:10.977Z to 2026-12-04T04:38:16.083Z, 20 on claude-sonnet-5-5; its calls: Bash 14, Read 2, Write 8, SubagentHandback 3. Of the calls the script lists as naming the main checkout, 7 are the Bash tool's starting folder, and 1 is its hand-back, whose text says it read nothing there; none reads or writes there otherwise by that list. The gate report it applies: `state/consults/gates/2026-12-04-shell-filter-panel-says-applied-after-a-refused-reopen-build-gate-at-e2873c29-architect.md`. Nothing is changed or masked.*

---

## The first message: the stop

STOP: step 1 (w2-01-apply.mjs), the comment-line check on D-1 item 3 failed, so the script wrote nothing. No commit and no push.

- **Cause:** the line holding item 3's Old is FilterPanel.tsx line 19. After its leading spaces it begins with `/** ` (`  /** \`App.tsx\`'s reopen mark: true from a reopen's admission, ...`). The brief's check accepts only a line that begins with `*` or `//`. This is a one-line JSDoc comment, so the line is a comment, but it is not what the brief's rule allows. I did not widen the check, because that would depart from the brief. Do you want the check widened to also accept `/*`? If so I will re-run.
- **Passed before the failure:** the span bytes and sha256 checks for all four spans and the Old-once-per-file check. The span checks match THE FOUR SPANS. I did not verify the `*/` check or the comment-line checks for D-1 items 1 and 2, because the loop stopped at item 3, which is span index 2.
- **Worktree:** D:/wt/fpanel is at e2873c296a48d0a652b08e8da073f4f6683c8858 and `git status --porcelain` was empty at the start. The sizes and sha256s of the three files matched the brief. After the failed run, `git diff --numstat` printed nothing, so the files are unchanged.
- **Scripts (both in D:/wt-data/fpanel/work/):**
  - w2-01-apply.mjs is 3366 bytes, sha256 0ef6224ed035329e5f095990d78f25cb75a3dfe01a7e0ac495ccccce25671e10. It printed `FAIL: span 2 not a comment line` and exited 1.
  - w2-02-check.mjs is 1214 bytes, sha256 f7a1ccb1b1f9ccc557e87e692a614efd7311cbf1f8fa4cffdcb831291d6da6b9. I ran it as a sanity check. For each of the four files it printed new:0 old:1 and exited 1, which is the expected result before any change.
- **Checks not run:** the diff, the numstat check after a change, verify-cites, the message file, the commit and the push.
- **df at the start:** C: 47421 MB available and D: 60919 MB available, both above the floors. I did not take an end reading, because I stopped early and wrote nothing large.
- **Departures:** none. The only stop is the one above.

---

## The second message: the commit

PUSHED: a60788768eceab194742840113dcefc6c266f8e9

**Correction.** The comment-line check was widened at the coordinator's word, after my first stop. A line now counts as a comment if it begins with `*`, `//` or `/*`. If the line holds `*/`, the Old must stand wholly before the first `*/`. I wrote and ran `w2-03-apply.mjs`. The earlier `w2-01-apply.mjs` stopped at the old check and wrote nothing.

**The diff** (`git -C D:/wt/fpanel diff e2873c29 HEAD`; I took it before the commit, so it is the same change). Three files changed, 4 insertions and 4 deletions. Only the four spans changed:
- `frontends/shell/e2e/README.md`, line 886: the provenance line now reads "... Amendment 54 item 9 (E-REOPEN R1 to R9 and E-CHANGED), its E-REFUSED step follows `governance/forms/frontends/SHELL-FILTER-PANEL-SAYS-APPLIED-AFTER-A-REFUSED-REOPEN-PREREGISTRATION.md` §3 and §4, and its sentences are not the human's wording."
- `frontends/shell/src/App.tsx`, mark doc, lines 990-991: "issued or a filter change commits." became "issued, a filter change commits or another open is admitted (`handleAdmitted`)."
- `frontends/shell/src/App.tsx`, `handleReopened` doc, line 1234: "is issued or a filter change commits." became "is issued, a filter change commits or another open is admitted."
- `frontends/shell/src/filter/FilterPanel.tsx`, `notAppliedToMap` doc, line 19: "is issued or a filter change commits." became "is issued, a filter change commits or another open is admitted."

**Scripts** (all in `D:/wt-data/fpanel/work/`):
- `w2-01-apply.mjs`: 3366 bytes, sha256 0ef6224ed035329e5f095990d78f25cb75a3dfe01a7e0ac495ccccce25671e10. It printed `FAIL: span 2 not a comment line`, exited 1 and wrote nothing.
- `w2-03-apply.mjs`: 3461 bytes, sha256 fb45dec46d80147bab31750720e9a71650f7502c1e1026b0b838ca465b99c059. It printed `OK applied 4` and exited 0. It checked all four spans' lengths and sha256s against THE FOUR SPANS.
- `w2-02-check.mjs`: 1214 bytes, sha256 f7a1ccb1b1f9ccc557e87e692a614efd7311cbf1f8fa4cffdcb831291d6da6b9. It exited 0. It found each New exactly once and no Old in any of the four spans.

**Checks:**
- `git diff --numstat` showed exactly the three paths: README.md 1/1, App.tsx 2/2, FilterPanel.tsx 1/1.
- `node scripts/plan/verify-cites.mjs` exited 0 (`verify:cites PASS`). It also printed 411 loose-reference advisories, none about these files.
- I ran no test, as the brief says.
- Commit a60788768eceab194742840113dcefc6c266f8e9 has the subject the brief gave, with the `-s` sign-off and the Co-Authored-By trailer. `git status --porcelain` is empty afterwards.
- Push output: `e2873c29..a6078876  cut/shell-filter-panel-says-applied-after-a-refused-reopen -> cut/shell-filter-panel-says-applied-after-a-refused-reopen` at `https://github.com/<owner>/spatial-ide.git`.

**df:**
- At the start, C: had 47421 MB available and D: had 60919 MB available.
- After the commit, C: had 47420 MB and D: 60919 MB. I took no reading after the push, which wrote nothing to disk beyond the git objects.

**Departures:** the one correction above, made at the coordinator's word. I opened or read nothing in C:/dev/spatial-ide, no transcript and no temp file other than my own TMP folder. I opened no pull request and started no hold, watcher or app.
